export const description = 'Write text in small capitals';

const letters = [...'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'];

export function run(args) {
  return args.join(' ').replace(/[a-z]/g, (char) => letters[char.charCodeAt(0) - 97]);
}
