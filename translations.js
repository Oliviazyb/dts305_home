"use strict";

// Choice translations follow the order of the English choices in game.js.
const translations = {
  "zh-CN": {
    ui: {
      language: "语言", brand: "回家之路", help: "怎么玩", reset: "重新出发 ↺",
      title: "重新规划", subtitle: "回家的路",
      intro: "你手里有钥匙，却还是想回家。",
      openingThought: "「我要回家，回到最初的美好。」",
      openingContinue: "继续",
      openingAlt: "一个人握着公寓的钥匙，脑海里浮现一间亮着暖灯的厨房，桌上多摆了一副碗筷。",
      guideIntro: "你从自己的公寓出发。你可以去找记忆里的家，也可以看看，今天的你能在这里和谁一起过日子。",
      guideRules: "先看当前地点的通行规则，再决定下一步。",
      guideMap: "发光箭头标出你的位置。深青色实线是可走路线，深红色虚线是受限路线。星号标出你地图上的「家」。",
      guideChoices: "点击选项，或按对应的数字键。想查其他地点的规则，可以展开地图下方的“地点与通行规则”。",
      close: "关闭", map: "街区地图", you: "你的位置", open: "可走路线", restricted: "受限路线",
      places: "地点与通行规则", next: "接下来想做什么？", log: "行程记录", course: "DTS305 · 期末项目",
      here: "当前位置", complete: "行程结束", shared: "已批准共享钥匙", pass: "已领取访客证", noPass: "未领取访客证", home: "家",
      access: "通行规则", outcome: "现在谁能进入", again: "再走一次", logStart: "你的行程从公寓开始。",
      privateLane: "私人通道", river: "河流", north: "北",
      mapLocation: (name, rule) => `街区地图。当前位置：${name}。${rule}`,
    },
    scenes: {
      room: {
        name: "你的公寓",
        purpose: "这是你现在住的地方。\n从这里出发，去找记忆中的家。",
        rule: "你有公寓的钥匙，随时可以出门或回来。",
        story: "暖气管响了一下，包还搁在门边。你的信寄到这里，钥匙也能打开这里的门。可你仿佛听见旧厨房里有人又添了一副碗筷。你说不清自己是想回到那儿，还是只想离开这里。",
        choices: [["出门去车站", "带上钥匙，查一查记忆里的那个地址。"]],
      },
      station: {
        name: "车站",
        purpose: "选一条路，去看看你长大的那间屋子。",
        rule: "车站对公众开放，离开车站无需通行证。",
        story: "你出生在这里。你知道哪家店关门早，也知道一下雨哪段人行道就会积水。可要是有人问你觉得自己属于哪里，你还是答不上来。你把童年的地址标成“家”，打开地图。",
        choices: [
          ["前往花园门", "看看能不能走捷径。"],
          ["前往市场", "沿公共人行道走，在市场遇见努尔。"],
        ],
      },
      gate: {
        name: "花园门",
        purpose: "这里有一条通往旧屋的捷径。",
        rule: "只有居民可以走这道门。访客可到办证处申请使用另一条路。",
        story: "保安查了居民名册。上面没有你的名字。",
        choices: [
          ["前往市场", "从公共道路绕过围栏。"],
          ["前往办证处", "询问如何申请临时访客证。"],
        ],
      },
      office: {
        name: "办证处",
        purpose: "领取临时访客证，走另一条路去旧屋。",
        rule: "访客证到黄昏失效。工作人员要求你缩写证件上的姓名，并把午餐留在柜台。",
        story: "自助终端标出了你名字里的空格。工作人员说，证件上可以只印第一个音节。",
        choices: [
          ["接受访客证", "用缩写的名字办证，留下午餐，然后去旧屋。"],
          ["拒绝办证，前往市场", "保留完整的姓名，带上你的午餐。去市场无需通行证。"],
        ],
      },
      market: {
        name: "市场",
        purpose: "在这里遇见努尔。她知道通往旧屋和庭院的公共路线。",
        rule: "市场和周围的人行道向所有人开放。",
        story: "努尔在街角商店楼上住了十一年，楼里却仍把她登记为访客。她提出陪你走一段。",
        choices: [
          ["和努尔去庭院", "见见邻居，一起决定谁能领到钥匙。"],
          ["和努尔去旧屋", "去看看你标记为“家”的地址。"],
        ],
      },
      porch: {
        name: "旧屋",
        purpose: "看看你在地图上标记为“家”的地方。",
        rule: "受现任屋主邀请才能到门廊做客，访客不能过夜。",
        story: "屋主端来一杯茶，又搬来一把椅子。蓝瓷砖已经不在了。你坐在门廊上，听见她女儿在屋里摆碗筷。你先认出了那个声音，才想起为什么熟悉。",
        choices: [
          ["把公寓标为「家」", "把旧屋留在地图上，回到现在住的公寓。"],
          ["前往庭院", "看看谁能使用这个社区的公共空间。"],
          ["暂时不设目的地，继续走", "清除今晚的导航目的地，离开门廊。"],
        ],
      },
      yard: {
        name: "庭院",
        purpose: "和邻居一起决定谁可以使用社区庭院。",
        rule: "下午六点前，所有人都可以进来。六点后，只有持钥匙的人可以进入。",
        story: "一位居民愿意把备用钥匙借给你。努尔想请你一起提议共享钥匙，再排个轮班表，决定谁负责关门。",
        choices: [
          ["提议共享钥匙", "请邻居投票决定是否共享钥匙、轮流关门。"],
          ["借用备用钥匙", "下午六点后你能回来，努尔仍然需要钥匙。"],
          ["把公寓标为「家」", "回到现在住的公寓。庭院的通行规则照旧。"],
        ],
      },
      returnHome: {
        title: "你把公寓标为了「家」。",
        story: "你原本盼着再见到那间厨房、那块蓝瓷砖，还有为你多摆的一副碗筷。你打开地图，把童年的地址改成「旧屋」。回到公寓时，你停了一会儿，才在这个地址上输入「家」。你还是说不清自己属于哪里。只是今晚，你想回到这里。",
        gps: "旧屋的门廊仅接受受邀访客。庭院下午六点前对所有人开放，之后需要钥匙。",
      },
      leave: {
        title: "还没有设定目的地。",
        story: "你谢过屋主，把手机收进口袋。公寓的钥匙还在。今晚你可以回去，也可以再走一段。这一次，下个路口往哪拐，由你自己决定。",
        gps: "公寓仍可用钥匙进入，旧屋仍需屋主邀请。下一站暂时留空。",
      },
      spare: {
        title: "你借到了一把钥匙。",
        story: "六点后你回到庭院，自己开门进去。努尔在外面朝你挥手。邻居可以把钥匙借给你，发钥匙的权力依然掌握在居民手里。",
        gps: "你可以用借来的钥匙在下午六点后进入。努尔只能在公共开放时段进入。",
      },
      shared: {
        title: "你和努尔都有了钥匙。",
        story: "邻居们投票决定试行一个月。努尔报名负责周五关门，并递给你第二把钥匙。手机上旧地址还标着星，你在它旁边加上了庭院。",
        gps: "试行一个月。你和努尔在下午六点后都能进入。邻居们届时会一起重新讨论规则。",
      },
    },
  },
  fr: {
    ui: {
      language: "Langue", brand: "LE CHEMIN DU RETOUR", help: "Comment jouer", reset: "Recommencer ↺",
      title: "Recalculer le", subtitle: "chemin du retour",
      intro: "Vous avez une clé. Pourtant, vous avez envie de rentrer chez vous.",
      openingThought: "« Je veux rentrer chez moi, retrouver la douceur des premiers jours. »",
      openingContinue: "Continuer",
      openingAlt: "Une personne tient sa clé d’appartement et imagine une cuisine éclairée d’une lumière chaude, où un bol de plus a été posé sur la table.",
      guideIntro: "Vous partez de votre appartement. Cherchez la maison de vos souvenirs ou découvrez avec qui vous pourriez vous sentir chez vous ici.",
      guideRules: "Lisez la règle d’accès du lieu où vous êtes, puis choisissez la suite.",
      guideMap: "La flèche lumineuse indique votre position. Les lignes bleu-vert continues indiquent les trajets ouverts, et les tirets rouges, les accès restreints. L’étoile indique l’adresse marquée « Chez moi ».",
      guideChoices: "Cliquez sur une option ou appuyez sur son numéro. Ouvrez « Lieux et règles d’accès » sous la carte pour consulter les règles du quartier.",
      close: "Fermer", map: "Carte du quartier", you: "Vous", open: "Trajet ouvert", restricted: "Accès restreint",
      places: "Lieux et règles d’accès", next: "Que voulez-vous faire ?", log: "Journal du trajet", course: "DTS305 · PROJET FINAL",
      here: "VOUS ÊTES ICI", complete: "TRAJET TERMINÉ", shared: "Clés partagées approuvées", pass: "Laissez-passer délivré", noPass: "Aucun laissez-passer", home: "Chez moi",
      access: "Règle d’accès", outcome: "Qui peut entrer maintenant ?", again: "Refaire le trajet", logStart: "Votre trajet commence dans votre appartement.",
      privateLane: "PASSAGE PRIVÉ", river: "RIVIÈRE", north: "N",
      mapLocation: (name, rule) => `Carte du quartier. Vous êtes ici : ${name}. ${rule}`,
    },
    scenes: {
      room: {
        name: "Votre appartement",
        purpose: "C’est ici que vous vivez aujourd’hui.\nPartez d’ici à la recherche du foyer dont vous vous souvenez.",
        rule: "Vous avez la clé de l’appartement. Vous pouvez aller et venir.",
        story: "Le radiateur cliquette. Votre sac est encore près de la porte. C’est ici que votre courrier arrive, ici que votre clé ouvre la porte. Pourtant, vous entendez presque quelqu’un ajouter un couvert à la table de votre enfance. Vous ne savez plus si vous voulez retourner là-bas ou simplement sortir d’ici.",
        choices: [["Sortir et aller à la gare", "Prenez vos clés et recherchez la maison de vos souvenirs."]],
      },
      station: {
        name: "Gare",
        purpose: "Choisissez un trajet vers la maison où vous avez grandi.",
        rule: "La gare est ouverte à tous. Aucun laissez-passer n’est nécessaire pour en sortir.",
        story: "Vous êtes né ici. Vous savez quels commerces ferment tôt et où le trottoir se couvre d’eau après la pluie. Si l’on vous demandait où vous vous sentez chez vous, vous ne sauriez toujours pas quoi répondre. Vous enregistrez l’adresse de votre enfance sous « Chez moi » et ouvrez la carte.",
        choices: [
          ["Aller à la Grille du jardin", "Vérifiez si vous pouvez prendre le raccourci."],
          ["Aller au Marché", "Suivez le trottoir public pour rencontrer Noor."],
        ],
      },
      gate: {
        name: "Grille du jardin",
        purpose: "Un raccourci vers l’Ancienne maison.",
        rule: "Cette grille est réservée aux résidents. Le Bureau des permis propose un autre trajet aux visiteurs.",
        story: "Un gardien consulte la liste des résidents. Votre nom n’y figure pas.",
        choices: [
          ["Aller au Marché", "Contournez la clôture par la voie publique."],
          ["Aller au Bureau des permis", "Renseignez-vous sur le laissez-passer temporaire."],
        ],
      },
      office: {
        name: "Bureau des permis",
        purpose: "Obtenez un laissez-passer temporaire pour rejoindre l’Ancienne maison par un autre trajet.",
        rule: "Le laissez-passer expire à la tombée de la nuit. On vous demande d’abréger votre nom sur le document et de laisser votre repas au comptoir.",
        story: "La borne signale les espaces dans votre nom. La personne au comptoir propose de n’imprimer que la première syllabe.",
        choices: [
          ["Accepter le laissez-passer", "Utilisez le nom abrégé, laissez votre repas et allez à l’Ancienne maison."],
          ["Refuser et aller au Marché", "Gardez votre nom complet et votre repas. Aucun laissez-passer requis."],
        ],
      },
      market: {
        name: "Marché",
        purpose: "Rencontrez Noor. Elle connaît les chemins publics vers l’Ancienne maison et la Cour commune.",
        rule: "Le marché et ses trottoirs sont ouverts à tous.",
        story: "Noor habite au-dessus du commerce du coin depuis onze ans. Dans son immeuble, elle figure toujours sur la liste des visiteurs. Elle vous propose de vous accompagner.",
        choices: [
          ["Aller dans la Cour commune avec Noor", "Rencontrez les voisins et discutez de qui pourra avoir une clé."],
          ["Aller à l’Ancienne maison avec Noor", "Retrouvez l’adresse enregistrée sous « Chez moi »."],
        ],
      },
      porch: {
        name: "Ancienne maison",
        purpose: "Découvrez ce qu’est devenue l’adresse enregistrée sous « Chez moi ».",
        rule: "La propriétaire actuelle reçoit sur le perron sur invitation. Les visiteurs ne peuvent pas passer la nuit.",
        story: "La propriétaire vous apporte une chaise et une tasse de thé. Le carreau bleu a disparu. Du perron, vous entendez sa fille mettre la table. Vous reconnaissez le bruit avant de comprendre pourquoi il vous est si familier.",
        choices: [
          ["Marquer votre appartement « Chez moi »", "Gardez l’ancienne maison sur la carte et retournez à votre appartement."],
          ["Aller à la Cour commune", "Découvrez qui peut utiliser cet espace partagé."],
          ["Continuer à marcher sans destination", "Effacez la destination pour ce soir et quittez le perron."],
        ],
      },
      yard: {
        name: "Cour commune",
        purpose: "Décidez avec les voisins qui pourra utiliser la cour du quartier.",
        rule: "Tout le monde peut entrer jusqu’à 18 h. Ensuite, il faut une clé.",
        story: "Quelqu’un vous propose de vous prêter un double. Noor vous demande de l’aider à proposer des clés partagées et un tour de rôle pour fermer la grille.",
        choices: [
          ["Proposer des clés partagées", "Demandez aux voisins de voter sur l’accès partagé et les tours de fermeture."],
          ["Emprunter la clé de secours", "Vous pourrez revenir après 18 h. Noor aura toujours besoin d’une clé."],
          ["Marquer votre appartement « Chez moi »", "Retournez à votre appartement. Les règles d’accès à la cour restent les mêmes."],
        ],
      },
      returnHome: {
        title: "Vous marquez votre appartement « Chez moi ».",
        story: "Vous espériez retrouver la cuisine, le carreau bleu et un couvert déjà mis pour vous. Sur la carte, vous renommez l’adresse « Ancienne maison ». De retour à votre appartement, vous hésitez un instant avant d’écrire « Chez moi ». Vous ne savez toujours pas où vous vous sentez à votre place. Mais ce soir, c’est ici que vous avez envie de rentrer.",
        gps: "Le perron de l’Ancienne maison se visite sur invitation. La Cour commune est ouverte à tous jusqu’à 18 h. Après, il faut une clé.",
      },
      leave: {
        title: "Aucune destination définie.",
        story: "Vous la remerciez pour le thé et glissez votre téléphone dans votre poche. Vous avez toujours la clé de votre appartement. Vous pourriez y rentrer ce soir. Vous pourriez aussi marcher encore un peu. Pour une fois, c’est à vous de décider où tourner.",
        gps: "Vous avez toujours accès à votre appartement. L’Ancienne maison reste accessible sur invitation. Vous laissez la prochaine destination vide.",
      },
      spare: {
        title: "Vous avez emprunté une clé.",
        story: "Vous revenez après 18 h et ouvrez la grille. Noor vous salue depuis l’extérieur. Votre voisin vous prête sa clé, et les résidents gardent le contrôle de sa distribution.",
        gps: "Vous pouvez entrer après 18 h avec la clé empruntée. Noor peut entrer pendant les heures d’ouverture au public.",
      },
      shared: {
        title: "Vous et Noor partagez l’accès.",
        story: "Les voisins votent pour un mois d’essai. Noor s’inscrit pour fermer le vendredi et vous tend une deuxième clé. Sur votre téléphone, l’ancienne adresse a toujours son étoile. Vous ajoutez la cour à côté.",
        gps: "Pendant un mois, Noor et vous pourrez entrer après 18 h. Les voisins réexamineront ensuite les règles ensemble.",
      },
    },
  },
};
