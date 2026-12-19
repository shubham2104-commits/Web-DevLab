function formatName(first, last) {
  let f = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
  let l = last.charAt(0).toUpperCase() + last.slice(1).toLowerCase();
  return `${f} ${l}`;
}
function makeSlug(text) {
  let small = text.toLowerCase();
  let slug = small.replaceAll(" ", "-");
  return slug;
}
function cutText(text, max) {
  if (text.length > max) {
    return text.slice(0, max) + "...";
  } else {
    return text;
  }
}
function hideEmail(email) {
  let parts = email.split("@");
  let name = parts[0];
  let domain = parts[1];
  let hidden = name.charAt(0) + "*****";
  return `${hidden}@${domain}`;
}
console.log(formatName("sHUBHAM", "sRIVASTAVA"));
console.log(makeSlug("Shubham Srivastava Portfolio"));
console.log(cutText("Shubham Srivastava is a web developer", 20));
console.log(hideEmail("shubham@gmail.com"));