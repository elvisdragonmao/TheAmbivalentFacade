const destination = "https://miaomiaoart.co/works/projects/the-ambivalent-facade";

export default {
  fetch(request) {
    const status = request.method === "GET" || request.method === "HEAD" ? 301 : 303;
    return Response.redirect(destination, status);
  },
};
