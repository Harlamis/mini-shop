export interface MyReview {
  id: string
  productId: number
  rating: number
  comment: string
  authorName: string
  createdAt: string
  updatedAt: string | null
}

export type ReviewInput = Pick<MyReview, 'productId' | 'rating' | 'comment' | 'authorName'>

export type ReviewPatch = Partial<Pick<MyReview, 'rating' | 'comment' | 'authorName'>>
