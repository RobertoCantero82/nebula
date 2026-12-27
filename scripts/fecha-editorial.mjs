// Fecha editorial local, con o sin hora ISO y comillas YAML.
const patron=/^fecha:[ \t]*(["']?)(\d{4}-\d{2}-\d{2})(?:[Tt ][0-2]\d:[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:[Zz]|\+\d{2}:?\d{2}|-\d{2}:?\d{2})?)?\1[ \t]*(?:#.*)?$/m;
export const fechaEditorial=front=>front.match(patron)?.[2]??null;
