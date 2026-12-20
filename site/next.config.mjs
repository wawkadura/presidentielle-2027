/** Site statique : `npm run build` produit le dossier out/, publiable tel quel. */
const config = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default config;
