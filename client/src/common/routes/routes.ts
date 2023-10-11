const homePath = "/";
const profilePath = "profile";
const aboutPath = "about";
const loginPath = "login";
const registerPath = "register";
const _3dModelsPath = "3d-models";
const myModelsPath = "my-models";

export const paths = {
  homePath,
  profilePath,
  aboutPath,
  loginPath,
  registerPath,
  _3dModelsPath,
  myModelsPath,
};

export const headerNavLinks = [
  {
    label: "3D Models",
    path: `/${_3dModelsPath}`,
  },
  {
    label: "My Models",
    path: `/${myModelsPath}`,
  },
  {
    label: "Profile",
    path: `/${profilePath}`,
  },
  {
    label: "About",
    path: `/${aboutPath}`,
  },
];
