const discord = require('discord.js');
const bot = new discord.Client();
const keepAlive = require('./server.js');

bot.once('ready', () => {
  console.log('Hello Worl!');
  bot.user.setActivity('<<HELP');
});

bot.on('guildMemberAdd', member => {
  console.log("yes !!!");
  member.guild.channels.cache.find(channel => channel.id === "804433211207581776").send(`Bienvenue ! ${ member } `);
  mid = member.id;
  mus = member.user.tag;
  member.guild.channels.create(`${mus}`, {
    type: 'text',
    permissionOverwrites: [
      {
        id: `${mid}`,
        deny: ['CREATE_INSTANT_INVITE','KICK_MEMBERS','MANAGE_WEBHOOKS','MANAGE_CHANNELS','MANAGE_MESSAGES','SEND_TTS_MESSAGES','MENTION_EVERYONE','ADMINISTRATOR','MANAGE_ROLES','MANAGE_GUILD'],
        allow: ['VIEW_CHANNEL','SEND_MESSAGES','READ_MESSAGE_HISTORY','ATTACH_FILES','USE_EXTERNAL_EMOJIS','EMBED_LINKS','ADD_REACTIONS'],
      }, 
    ],
  })

});

bot.on('guildMemberRemove', member => {
  console.log("no...");
  member.guild.channels.cache.find(channel => channel.id === "804433211207581776").send(`Aurevoir ! ${ member }`);
  mid = member.id;
  mus = member.user.tag;
  console.log(`${mus}`);
});

bot.on('message', msg => {

  function delete_wait(){
    msg.channel.bulkDelete(1)
  }
  function rct(){
    msg.react('👍');
  }

  
  // Prefix for commands
  const prefix = "<<";

  if (!msg.content.startsWith(prefix)) return;

  // Splits the command from the prefix
  const args = msg.content.slice(prefix.length).trim().split(/ +/g);
  
  // Turns any upper case letters to lower case
  const command = args.shift().toLowerCase();

  // Keeps the bot from triggering commands from other bots
  if (msg.author.bot) return;
  
  if (!msg.guild){
    return msg.reply("Pas message privée !");
  }

  // Turns any upper case letters to lower case
  //const command = args.shift().toLowerCase();
  
  if (command === "help" /*&& msg.member.roles.cache.has('795762329697910854')*/) {
    let embed = new discord.MessageEmbed()
      .setTitle("MENUE - HELP")
      .setDescription("Le préfix par défault est : `<<`")
      .setColor("#fa8500")
      .addField("Prefix + clean [messages]", "Effacer un nombre de message compris entre [1 et 100]")
      .addField("Prefix + m-up", "Connaître le nombre de membre du serveur [en ligne]")
      .addField("Prefix + m-down", "Connaître le nombre de membre du serveur [hors ligne]")
    msg.channel.bulkDelete(1);
    msg.channel.send(embed);
  }else if (command === "help"){
    let embed = new discord.MessageEmbed()
      .setTitle("Command : HELP")
      .setColor("#ff0a54")
      .addField("<:no:796179170987999232> < Erreur_Permission >", "Tu n'as pas le droit de faire cette commande !")
    msg.channel.bulkDelete(1);
    msg.author.send(embed);
  }


  // Basic Command to check the ping of your bot
  if (command === "s") {
    let embed = new discord.MessageEmbed()
      .setTitle("Command : RESET")
      .setColor("#00f5d4")
      .addField("<:yes:796473810475155507> < Valid >", "Effectué avec succés !")
    msg.channel.bulkDelete(1).then(msg.author.send(embed));
  }

  if (command === "b") {
    msg.channel.send("A");
    setTimeout(rct, 1000);
  }
  
  // Command for help
  if (command === 'm-up') {
    const f = msg.guild.members.cache.filter(member => !member.user.bot).size;
    if (f > 1 ){
      msg.channel.bulkDelete(1).then(msg.channel.send(`${ f }`));
    }else{
      let embed = new discord.MessageEmbed()
      .setTitle("COMMAND : `M-UP`")
      .setColor("#00fac1")
      .addField("Serveur", "```Vous êtes le seul online```")
    msg.channel.bulkDelete(1).then(msg.channel.send(embed));
    setTimeout(delete_wait, 10000);
    }
  }

  if (command === 'm-down') {
    const f = msg.guild.memberCount;
    const m = msg.guild.members.size;
    let embed = new discord.MessageEmbed()
      .setTitle("Command : RESET")
      .setColor("#00f5d4")
      .addField("<:yes:796473810475155507> < Valid >", "Effectué avec succés !")
    msg.channel.bulkDelete(1).then(msg.channel.send(`AAA : ${ m }`));
  }

  if (command === 'clean' && args[0] <=100 && args.length == 1){
    msg.channel.bulkDelete(1);
    msg.channel.send("traitement en cours...");
    //const regex = /[0-9]{1,2}/i;
    msg.channel.bulkDelete(`${ args[0] }`)
    .then(msg.channel.send(`**[ ${ args[0] } ] Messages effacés !**`))
    .catch(console.error);
    // msg.channel.send("**Aucun message à supprimer dans ce salon !**")
    setTimeout(delete_wait, 3000);
  }else if (command === 'clean'){
    let embed = new discord.MessageEmbed()
      .setTitle("COMMAND : `CLEAN`")
      .setDescription("Erreur sur cette commande, regarde les `informations utiles` ci-dessous pour résoudre le problème !")
      .setColor("#fa2d00")
      .addField("Syntax", "```>> clean <nombre-messages>```")
      .addField("Messages", "```Min : 1 \nMax : 100```")
    msg.channel.bulkDelete(1);
    msg.author.send(embed);
  }
  
});


keepAlive();
bot.login(process.env.TOKEN);
