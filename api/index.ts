// Vercel serverless entry: reuses the Express API. Static files are served by Vercel.
import { createApi } from "../server/app";

export default createApi();
