const { web3Instance, powerupsInstance } = require('../instances/powerups.instance');
const { sendTx } = require('./helpers/sendTx');

module.exports = {
    mintItem: async (req, res) => {
        try {
            const toAddress = web3Instance.utils.toChecksumAddress(req.query.to);
            const shoot     = req.query.shoot.length != 2 ? new Error('Invalid shoot') : req.query.shoot;
            const pass      = req.query.pass.length != 2 ? new Error('Invalid pass') : req.query.pass;
            const defense   = req.query.defense.length != 2 ? new Error('Invalid defense') : req.query.defense;
            const attack    = req.query.attack.length != 2 ? new Error('Invalid attack') : req.query.attack;
            const strength  = req.query.strength.length != 2 ? new Error('Invalid strength') : req.query.strength;
            const reflex    = req.query.reflex.length != 2 ? new Error('Invalid reflex') : req.query.reflex;
            const operation = req.query.symbols.length != 6 ? new Error('Invalid symbols') : req.query.symbols;
            let stats = shoot + pass + defense + attack + strength + reflex;

            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.POWERUPS_ADDRESS,
                data: powerupsInstance.methods.safeMint(toAddress, stats, operation).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                        from: process.env.MINTER_ADDRESS,
                        to: process.env.POWERUPS_ADDRESS,
                        gas: estimatedGas,
                        value: 0,
                        maxPriorityFeePerGas: price,
                        data: powerupsInstance.methods.safeMint(toAddress, stats, operation).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            })
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },
 
    equipItem: async (req, res) => {
        try {
            const playerId = req.query.athlete_id;
            const itemId = req.query.powerup_id;

            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.POWERUPS_ADDRESS,
                data: powerupsInstance.methods.equipItem(playerId, itemId).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                        from: process.env.MINTER_ADDRESS,
                        to: process.env.POWERUPS_ADDRESS,
                        gas: estimatedGas,
                        value: 0,
                        maxPriorityFeePerGas: price,
                        data: powerupsInstance.methods.equipItem(playerId, itemId).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            })
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },
    
    getItemReflex: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            
            await powerupsInstance.methods.getItemReflex(id).call().then( (reflex) => {
                res.json({ 'reflex': reflex });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getItemShoot: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            
            await powerupsInstance.methods.getItemShoot(id).call().then( (shoot) => {
                res.json({ 'shoot': shoot });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getItemAttack: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await powerupsInstance.methods.getItemAttack(id).call().then( (attack) => {
                res.json({ 'attack': attack });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getItemPass: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            
            await powerupsInstance.methods.getItemPass(id).call().then( (pass) => {
                res.json({ 'pass': pass });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getItemDefense: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            
            await powerupsInstance.methods.getItemDefense(id).call().then( (defense) => {
                res.json({ 'defense': defense });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },
    
    getItemStrength: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            
            await powerupsInstance.methods.getItemStrength(id).call().then( (strength) => {
                res.json({ 'strength': strength });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },
}
