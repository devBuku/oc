# Omegle Clone

it will be a peer 2 peer app (biggest benefit) (no middleman)
10 times simpler than google meet (multiple peer connections in a google meet) (at scale webrtc done in a different way because doing peer 2 peer when multiple people are connected will stress the bandwidth)
our platform will scale in a way it can support 1000 people for example but not all 1000 people will join or can join a single room but there will be 500 rooms with 2 people in each room

feat: rate limiter + fingerprinting
feat: Turnstile CAPTCHA integration
security: IP tracking for repeat offenders
feat: adding redis to scale
feat: Zero Sign-Up - No email, no account, no verification code. Click and chat.
feat: must work great on phone as well as desktop browser (ui must be smooth and lightweight)

1. FE = react / webrtc apis
2. BE = Realtime server (signalling server)
3. must be race-condition safe.
    Imagine A clicks Next while B simultaneously disconnects. Your matchmaking system must not accidentally pair A with two different people. (meaning must not trigger connection logic 2 times)
