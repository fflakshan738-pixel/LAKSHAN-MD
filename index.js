const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const PHONE_NUMBER = '94741448572'

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('session')
    const sock = makeWASocket({ 
        auth: state, 
        printQRInTerminal: false, 
        browser: ["Ubuntu", "Chrome", "20.0.04"] 
    })
    sock.ev.on('creds.update', saveCreds)

    if (!sock.authState.creds.registered) {
        // Code eka EKAI enne - maru wenne na
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(PHONE_NUMBER)
                console.log('PAIRING CODE: ' + code)
                console.log('Me code eka thappara 20k athulatha gahanna!')
            } catch (e) { console.log('Error: ' + e) }
        }, 3000)
    }

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update
        if (connection === 'close') {
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
            if (shouldReconnect) startBot()
        } else if (connection === 'open') { 
            console.log('Bot Connected ✅') 
        }
    })

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0]
        if (!msg.message || msg.key.fromMe) return
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || ''
        const from = msg.key.remoteJid
        if (text.toLowerCase() === 'hi') { 
            await sock.sendMessage(from, { text: 'Hi! 👋 *!menu* kiyala type karanna' }) 
        }
        if (text === '!menu') { 
            await sock.sendMessage(from, { text: '*MENU*\n\n!hi - Hello\n!info - Bot Info' }) 
        }
        if (text === '!info') { 
            await sock.sendMessage(from, { text: 'LAKSHAN-MD Bot 🔥' }) 
        }
    })
}
startBot()
