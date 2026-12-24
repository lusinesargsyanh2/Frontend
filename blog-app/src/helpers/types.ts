export type Post = {
  id: string;
  title: string;
  content: string;
};

export type Comment = {
  id: string;
  postId: string;
  username: string;
  comment: string;
};
