const {Telegraf} = require('telegraf')

const bot = new Telegraf('6365867565:AAGaYDa7V8mLMJBTc-RYjL4uEqP8PkhxNNs')

const password = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function generator(len){
	let result = ' '
	const charslen = password.length
	for(let i = 0; i < len; i++) {
		result += password.charAt(Math.floor(Math.random() * charslen))

	}
	return result
}

bot.catch((err, ctx) => {
  
})

bot.command('start', ctx => {
	bot.telegram.sendMessage(ctx.chat.id, `Hi ${ctx.from.first_name}!\nI am Password Generator Bot.I was made by @Qarvos to helping you choose strong passwords.`)
})

bot.command('new', ctx => {
	bot.telegram.sendMessage(ctx.chat.id, `I heard you want some new passwords...\nHow many characters do you want in your password sir?`)
})


bot.on("text", (ctx) => {
	let chars = ctx.message.text
	if (isNaN(chars)) {
		ctx.reply("Password length must be number,not a character...")
	}
	else{
    if (chars > 2048) {
      ctx.reply("Maximum password length is 2048.More is not supported...")
    }
    else {
      pwd = generator(chars)
      ctx.replyWithHTML(`Warning: For privacy this message will be deleted in 1 minutes.Please save this password and be quick.\n\nPassword: <code>${pwd}</code>`)
      setTimeout(() => {
        bot.telegram.deleteMessage(ctx.chat.id, ctx.message.message_id + 1)
      }, 60000)
    }
  }
})

console.log("Password bot works normally.")



bot.launch()