
const fs = require("fs");
const chalk = require("chalk")

global.BOT_TOKEN = "8802357106:AAHbI3bnF6Cyq1oVN5eBWrj_BTaqEyz4wpw" // create bot here https://t.me/Botfather and get bot token
global.BOT_NAME = "iyadelyoutuber BOT»࿅ 𓈪" //your bot name
global.OWNER_NAME = "https://t.me/iyadelyoutuber" //your name with sign @
global.OWNER = ["https://t.me/iyadelyoutuber", "https://t.me/iyadelyoutuber"] // Make sure the username is correct so that the special owner features can be used.
global.DEVELOPER = ["6942896935"] //developer telegram id to operate addprem delprem and listprem
global.pp = 'https://pin.it/5W3wbURdm' //your bot pp


//approval
global.GROUP_ID = -1003900173577; // Replace with your group ID
global.CHANNEL_ID =  -1003900173577; // Replace with your channel ID
global.GROUP_LINK = "https://t.me/iyadelyoutuber"; // Replace with your group link
global.CHANNEL_INVITE_LINK = "https://t.me/iyadelyoutuber"; // Replace with your private channel invite link
global.WHATSAPP_LINK = "https://wa.me/201011092756"; // Replace with your group link
global.YOUTUBE_LINK = "https://youtube.com/@iyada5ut-k8v?si=Yh-eFx6othTWucKz"; // Replace with your youtube link
global.INSTAGRAM_LINK = "https://chat.whatsapp.com/GdizCxx38CbLkfRnxu2FCK"; // Replace with your ig link

global.owner = global.owner = ['+201011092756'] //owner whatsapp

const {
   english
} = require("./lib");
global.language = english
global.lang = language

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})