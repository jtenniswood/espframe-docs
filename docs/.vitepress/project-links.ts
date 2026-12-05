export const projectRepository = 'https://github.com/jtenniswood/espframe'
export const projectRepositoryApi = 'https://api.github.com/repos/jtenniswood/espframe'
export const firmwareSite = 'https://jtenniswood.github.io/espframe/'

export const firmwareManifests = {
  v1: new URL('firmware/manifest.json', firmwareSite).href,
  v2: new URL('firmware/jc8012p4a1-v2/manifest.json', firmwareSite).href,
  v3: new URL('firmware/jc8012p4a1-v3/manifest.json', firmwareSite).href,
  xiaoEpaper: new URL('firmware/xiao-esp32-s3-plus-waveshare-75-v2/manifest.json', firmwareSite).href,
}
