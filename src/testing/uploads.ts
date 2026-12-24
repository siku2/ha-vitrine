// Pictures uploaded in a story. They're gone when the page loads again.
const uploads = new Map<string, File>();

const PREFIX = "media-source://image_upload/";

export const uploadedUrl = (mediaId: string): string => {
  const file = uploads.get(mediaId.replace(PREFIX, ""));
  if (!file) throw { code: "resolve_media_failed", message: "Unknown media item" };
  return URL.createObjectURL(file);
};

// HA's upload API, for the picture field.
export const fetchUploads = async (path: string, init?: RequestInit): Promise<Response> => {
  if (path === "/api/image/upload" && init?.body instanceof FormData) {
    const file = init.body.get("file") as File;
    const id = String(uploads.size + 1);
    uploads.set(id, file);
    return Response.json({ id, name: file.name, content_type: file.type });
  }
  const id = /^\/api\/image\/serve\/([^/]+)\//.exec(path)?.[1];
  return new Response(uploads.get(id ?? "") ?? null, { status: id && uploads.has(id) ? 200 : 404 });
};
