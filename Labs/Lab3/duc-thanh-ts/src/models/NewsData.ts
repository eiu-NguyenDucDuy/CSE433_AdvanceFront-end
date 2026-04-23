export type NewsData = {
  id: number;
  title: string;
  content: string;
  thumbnail: string;
  publishedDate: string;
  createdById: string;
};

export type NewsDataForHomePage = {
  id: number;
  thumbnail: string;
  title: string;
  content: string;
};
