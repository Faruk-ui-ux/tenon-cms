import type { SchemaTypeDefinition } from "sanity";
import { homePage } from "./homePage";
import { product } from "./product";

export const schemaTypes: SchemaTypeDefinition[] = [homePage, product];
