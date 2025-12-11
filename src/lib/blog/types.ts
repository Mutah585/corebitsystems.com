export interface CoverResult {
  type: "image" | "gradient";
  value: string;
}

export interface CoverPost {
  manualCover?: string | null;
  coverImage?: string | null;
  coverOg?: string | null;
  category?: string | null;
}