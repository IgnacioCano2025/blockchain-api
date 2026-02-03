/**
 * Send TX function
 * @param {*} web3 the instance of web3
 * @param {*} tx a raw tx to send
 * @param {*} res response to send
 * @param {*} tokenId 
 */
async function sendTx(web3, tx, res, tokenId) {
    const signedTx = await web3.eth.accounts.signTransaction(tx, process.env.MINTER_PRIVATE);

    web3.eth.sendSignedTransaction(signedTx.rawTransaction, function(error, hash) {
        if (res == null) return;
        hash ? res.json({ 'hash': hash, 'token_id': tokenId }) : res.json({ 'error': 'Unknown error'});
    });
}

module.exports = { sendTx };
