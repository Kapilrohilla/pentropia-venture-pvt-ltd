import type { Access } from "payload";

export const isLoggedIn: Access = ({ req }) => Boolean(req.user);

/** Editors see drafts; everyone else sees published content only. */
export const publishedOrLoggedIn: Access = ({ req }) => (req.user ? true : { _status: { equals: "published" } });

/** Content the website reads: public once published, editable by logged-in users. */
export const contentAccess = {
  read: publishedOrLoggedIn,
  create: isLoggedIn,
  update: isLoggedIn,
  delete: isLoggedIn,
};
