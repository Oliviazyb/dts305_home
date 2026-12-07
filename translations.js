"use strict";

// Choice translations follow the order of the English choices in game.js.
const translations = {
  "zh-CN": {
    ui: {
      language: "语言", brand: "回家之路", help: "怎么玩", reset: "重新出发 ↺",
      title: "重新规划", subtitle: "回家的路",
      intro: "你记得那个地址，这座城市却有了另一套规矩。",
      guideIntro: "你从车站出发。你可以去看看昔日的家，也可以和努尔一起逛逛街区。",
      guideRules: "先看当前地点的通行规则，再决定下一步。",
      guideMap: "发光箭头标出你的位置。深青色实线是可走路线，深红色虚线是受限路线。",
      guideChoices: "点击选项，或按对应的数字键。想查其他地点的规则，可以展开地图下方的“地点与通行规则”。",
      close: "关闭", map: "街区地图", you: "你的位置", open: "可走路线", restricted: "受限路线",
      places: "地点与通行规则", next: "接下来想做什么？", log: "行程记录", course: "DTS305 · 期末项目",
      here: "当前位置", complete: "行程结束", shared: "已批准共享钥匙", pass: "已领取访客证", noPass: "未领取访客证",
      access: "通行规则", outcome: "现在谁能进入", again: "再走一次", logStart: "你的行程从车站开始。",
      privateLane: "私人通道", river: "河流", north: "北",
      mapLocation: (name, rule) => `街区地图。当前位置：${name}。${rule}`,
    },
    scenes: {
      station: {
        name: "车站",
        purpose: "从这里出发，去找记忆中的家。",
        rule: "车站对公众开放，离开车站无需通行证。",
        story: "你记得厨房里那块磕掉一角的蓝瓷砖。你把旧地址保存为“家”，打开地图。",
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
        story: "屋主端来一杯茶，又搬来一把椅子。蓝瓷砖已经不在了，空出来的房间如今归她女儿用。",
        choices: [
          ["结束行程，保留旧地址", "让旧屋继续作为地图上的“家”。"],
          ["前往庭院", "看看谁能使用这个社区的公共空间。"],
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
          ["结束行程，保留旧地址", "庭院继续按现有规则开放。"],
        ],
      },
      pinned: {
        title: "你保留了地图上的旧地址。",
        story: "你把旧地址留在地图上。收到邀请时，你还可以到门廊坐坐。门合上的时候，你想起了早上出发前记忆里的那间厨房。",
        gps: "旧屋的门廊仅接受受邀访客。庭院下午六点前对所有人开放，之后需要钥匙。",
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
      intro: "Vous vous souvenez de l’adresse. La ville, elle, a changé les règles.",
      guideIntro: "Vous partez de la Gare. Retournez à votre ancienne maison ou découvrez le quartier avec Noor.",
      guideRules: "Lisez la règle d’accès du lieu où vous êtes, puis choisissez la suite.",
      guideMap: "La flèche lumineuse indique votre position. Les lignes bleu-vert continues indiquent les trajets ouverts, et les tirets rouges, les accès restreints.",
      guideChoices: "Cliquez sur une option ou appuyez sur son numéro. Ouvrez « Lieux et règles d’accès » sous la carte pour consulter les règles du quartier.",
      close: "Fermer", map: "Carte du quartier", you: "Vous", open: "Trajet ouvert", restricted: "Accès restreint",
      places: "Lieux et règles d’accès", next: "Que voulez-vous faire ?", log: "Journal du trajet", course: "DTS305 · PROJET FINAL",
      here: "VOUS ÊTES ICI", complete: "TRAJET TERMINÉ", shared: "Clés partagées approuvées", pass: "Laissez-passer délivré", noPass: "Aucun laissez-passer",
      access: "Règle d’accès", outcome: "Qui peut entrer maintenant ?", again: "Refaire le trajet", logStart: "Votre trajet commence à la gare.",
      privateLane: "PASSAGE PRIVÉ", river: "RIVIÈRE", north: "N",
      mapLocation: (name, rule) => `Carte du quartier. Vous êtes ici : ${name}. ${rule}`,
    },
    scenes: {
      station: {
        name: "Gare",
        purpose: "Partez retrouver la maison de vos souvenirs.",
        rule: "La gare est ouverte à tous. Aucun laissez-passer n’est nécessaire pour en sortir.",
        story: "Vous revoyez le carreau bleu ébréché dans la cuisine. Vous enregistrez l’ancienne adresse sous « Chez moi » et ouvrez la carte.",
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
        story: "La propriétaire vous apporte une chaise et une tasse de thé. Le carreau bleu a disparu et la chambre d’amis est devenue celle de sa fille.",
        choices: [
          ["Terminer ici et garder l’ancienne adresse", "Gardez cette maison marquée « Chez moi » sur la carte."],
          ["Aller à la Cour commune", "Découvrez qui peut utiliser cet espace partagé."],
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
          ["Terminer ici et garder l’ancienne adresse", "La cour garde ses règles d’accès actuelles."],
        ],
      },
      pinned: {
        title: "L’ancienne adresse reste sur la carte.",
        story: "Vous gardez l’adresse sur votre carte. Quand on vous invite, vous pouvez vous asseoir sur le perron. La porte se referme et vous retrouvez la cuisine telle que vous l’imaginiez ce matin.",
        gps: "Le perron de l’Ancienne maison se visite sur invitation. La Cour commune est ouverte à tous jusqu’à 18 h. Après, il faut une clé.",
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
