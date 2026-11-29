// Serves the static export (out/). Asset requests never reach this code; anything else
// falls through to the assets binding, which returns the 404 page.
export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
