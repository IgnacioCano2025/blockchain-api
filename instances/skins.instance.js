const { createAlchemyWeb3 } = require("@alch/alchemy-web3");
const web3Instance = createAlchemyWeb3("https://polygon-mumbai.g.alchemy.com/v2/jhWIFU1Fjjvgx7CE4hDm1c7lnqqZZ8-n");

const skinInstance = new web3Instance.eth.Contract(
    require(process.env.SKINS_ABI),
    web3Instance.utils.toChecksumAddress(process.env.SKINS_ADDRESS)
);

module.exports = { skinInstance, web3Instance }
