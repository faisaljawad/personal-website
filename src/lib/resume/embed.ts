import { readFile } from "node:fs/promises";
import path from "node:path";
import { Tokenizer } from "@huggingface/tokenizers";
import * as ort from "onnxruntime-node";

const MODEL_DIR = path.join(process.cwd(), "models", "all-MiniLM-L6-v2");
const MAX_TOKENS = 256;

async function load() {
  const [tokenizerJson, tokenizerConfig, session] = await Promise.all([
    readFile(path.join(MODEL_DIR, "tokenizer.json"), "utf8"),
    readFile(path.join(MODEL_DIR, "tokenizer_config.json"), "utf8"),
    ort.InferenceSession.create(path.join(MODEL_DIR, "model_quantized.onnx")),
  ]);
  return { tokenizer: new Tokenizer(JSON.parse(tokenizerJson), JSON.parse(tokenizerConfig)), session };
}

let loaded: ReturnType<typeof load> | undefined;

/** Loads the model once per server instance. A failed load is retried on the next call. */
function getModel() {
  loaded ??= load().catch((error) => {
    loaded = undefined;
    throw error;
  });
  return loaded;
}

/** Turns text into a unit-length vector, so the dot product of two vectors is their cosine similarity. */
export async function embed(text: string): Promise<number[]> {
  const { tokenizer, session } = await getModel();
  let ids = tokenizer.encode(text).ids;
  if (ids.length > MAX_TOKENS) ids = [...ids.slice(0, MAX_TOKENS - 1), ids[ids.length - 1]];

  const tensor = (values: number[]) => new ort.Tensor("int64", BigInt64Array.from(values, BigInt), [1, ids.length]);
  const output = await session.run({
    input_ids: tensor(ids),
    attention_mask: tensor(ids.map(() => 1)),
    token_type_ids: tensor(ids.map(() => 0)),
  });

  // Mean pooling over the tokens, then normalisation.
  const hidden = output[session.outputNames[0]];
  const data = hidden.data as Float32Array;
  const size = hidden.dims[2];
  const mean = new Array<number>(size).fill(0);
  for (let i = 0; i < data.length; i++) mean[i % size] += data[i];
  const length = Math.hypot(...mean);
  return mean.map((v) => v / length);
}
