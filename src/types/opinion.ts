export type StarRatingValue = 1 | 2 | 3 | 4 | 5;

export interface OpinionFormValues {
  authorName: string;
  rating: number;
  comment: string;
}

export type OpinionFieldName = keyof OpinionFormValues;

export type OpinionFieldErrors = Partial<Record<OpinionFieldName, string>>;

export interface CustomerOpinion {
  id: string;
  authorName: string;
  rating: StarRatingValue;
  comment: string;
  createdAtLabel: string;
}
