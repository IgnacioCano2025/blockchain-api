const { web3Instance, playerInstance } = require('../instances/player.instance');
const { sendTx } = require('./helpers/sendTx');

module.exports = {
    mintPlayer: async (req, res) => {
        try {
            const toAddress = web3Instance.utils.toChecksumAddress(req.query.to);
            const position  = req.query.position;
            const shoot     = req.query.shoot;
            const pass      = req.query.pass;
            const defense   = req.query.defense;
            const attack    = req.query.attack;
            const strength  = req.query.strength;
            const reflex    = req.query.reflex;
            const rarity    = req.query.rarity;
            const name      = req.query.name;
            const appeareance = req.query.appeareance;
            let stats = position + shoot + pass + defense + attack + strength + reflex;
            
            if (!(19 <= stats.length <= 20))
                throw new Error('Invalid stats');
            if (rarity > 7)
                throw new Error('Invalid rarity');
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.safeMint(toAddress, stats, rarity, appeareance, name).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.safeMint(toAddress, stats, rarity, appeareance, name).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    setPlayerPosition: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 2 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerPosition(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerPosition(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    setPlayerShoot: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 3 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerShoot(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerShoot(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },
  
    setPlayerPass: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 3 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerPass(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerPass(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    setPlayerDefense: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 3 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerDefense(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerDefense(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    setPlayerAttack: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 3 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerAttack(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerAttack(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    setPlayerStrength: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 3 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerStrength(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerStrength(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    setPlayerReflex: async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            const stat = req.query.stat.length != 3 ? new Error('Invalid stat') : req.query.stat;
            
            web3Instance.eth.estimateGas({
                from: process.env.MINTER_ADDRESS,
                to: process.env.PLAYER_ADDRESS,
                data: playerInstance.methods.setPlayerReflex(id, stat).encodeABI()
            }).then( (estimatedGas) => {
                web3Instance.eth.getMaxPriorityFeePerGas().then( (price) => {
                    sendTx(web3Instance, {
                            from: process.env.MINTER_ADDRESS,
                            to: process.env.PLAYER_ADDRESS,
                            gas: estimatedGas,
                            value: 0,
                            maxPriorityFeePerGas: price,
                            data: playerInstance.methods.setPlayerReflex(id, stat).encodeABI()
                    }, res);
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },
    
    getPlayerPosition: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerPosition(id).call().then( (position) => {
                res.json({ 'position': position });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerShoot: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerShoot(id).call().then( (shoot) => {
                res.json({ 'shoot': shoot });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerPass: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerPass(id).call().then( (pass) => {
                res.json({ 'pass': pass });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerDefense: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerDefense(id).call().then( (defense) => {
                res.json({ 'defense': defense });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerAttack: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerAttack(id).call().then( (attack) => {
                res.json({ 'attack': attack });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerStrength: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerStrength(id).call().then( (strength) => {
                res.json({ 'strength': strength });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerReflex: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerReflex(id).call().then( (reflex) => {
                res.json({ 'reflex': reflex });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    },

    getPlayerStats: async (req, res) => {
        try {
            const id = parseInt(req.query.id);

            await playerInstance.methods.getPlayerStats(id).call().then( (stats) => {
                res.json({
                    'position': stats[0],
                    'shoot': stats[1], 
                    'pass': stats[2],
                    'defense': stats[3],
                    'attack': stats[4],
                    'strength': stats[5],
                    'reflex': stats[6],
                });
            }).catch( (error) => {
                res.json({ 'error': error.message });
            });
        } catch (error) {
            res.json({ 'error': error.message });
        }
    }
}
