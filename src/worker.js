// Static assets Worker — Cloudflare handles asset serving via the [assets] binding;
// any request not matching an asset falls through here.
export default {
  async fetch(request, env, ctx) {
    return new Response("Not found", { status: 404 });
  }
};
