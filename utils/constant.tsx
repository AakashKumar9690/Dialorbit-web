export const API_BASE_URL = "https://api.astrosawal.com/";
//export const API_BASE_URL = "http://0.0.0.0:5001/";

//export const API_VERSION = "v1";
export const API_VERSION = "dev";

export const API_URL = API_BASE_URL+API_VERSION;

export const AUTH_TYPE={
    CUSTOMER:'CUSTOMER',
    ASTROLOGER:'ASTROLOGER'
}
export const CUSTOMER_API_ENDPOINTS = {
    AUTH:{
        LOGIN:"customer/auth/login",
        LOGIN_VERIFY:"customer/auth/login/verify",
        REFRESH:"customer/auth/refresh",
        LOGOUT:"customer/auth/logout"
    },
    STATS:"customer/stats",
    PROFILE:"customer/profile",
    PROFILE_PIC:"customer/profile/pic",
    WALLET:"customer/wallet",
    PUSHTOKEN:"customer/devicetoken",
    PAYMENT:"customer/payment/ccavanue",
    TRANSACTION:"customer/transaction",
    CALL_LOGS:"customer/call",
    CHAT_LOGS:"customer/chat",
    APPOINTMENT:"customer/appointment",
    REVIEW:"customer/review",
    FEEDBACK:"customer/feedback",
    CHATROOM:"customer/chat/room",
    CALLROOM:"customer/call/room",
    YOUR_SAWAL:"customer/yourquestion",
    LIVE:"customer/live",
    NOTIFICATION:"customer/notification",
}

export const ASTROLOGER_API_ENDPOINTS = {
    AUTH:{
        LOGIN:"astrologer/auth/login",
        LOGIN_VERIFY:"astrologer/auth/login/verify",
        REFRESH:"astrologer/auth/refresh",
        LOGOUT:"astrologer/auth/logout"
    },
    STATS:"astrologer/auth/login",
    PROFILE:"astrologer/profile",
    PROFILE_PIC:"astrologer/profile/pic",
    WALLET:"astrologer/wallet",
    PUSHTOKEN:"astrologer/devicetoken",
    TRANSACTION:"astrologer/transaction",
    CALL_LOGS:"astrologer/call",
    CHAT_LOGS:"astrologer/chat",
    APPOINTMENT:"astrologer/appointment",
    REVIEW:"astrologer/review",
    FEEDBACK:"astrolger/feedback",
    CHATROOM:"astrolger/chat/room",
    CALLROOM:"astrolger/call/room",
}

export const PUBLIC_API_ENDPOINT = {
    LANGUAGE:"languages",
    SKILLS:"skills",
    GEOLOCATION:"geolocation/",
    ASTROLOGER_PROFILE:"astrologer/list/",
}

export const ROOM_TYPE = {
    CALL:'CALL',
    CHAT:'CHAT',
    ADD_BALANCE:'ADD_BALANCE',
    NONE:'NONE'
}

export const MODAL_TYPES = {
    REGISTER:"REGISTER",
    LOGIN:"LOGIN",
    LOGIN_OTP:"LOGIN_OTP",
    CALL:"CALL",
    CHAT:"CHAT",
    ADD_BALANCE:"ADD_BALANCE",
    PAYMENT:"PAYMENT",
    APPOINTMENT:"APPOINTMENT",
    LOW_BALANCE_WARNING:"LOW_BALANCE_WARNING",
    YOUR_SAWAL:"YOUR_SAWAL",
    LAST_YOUR_SAWAL_DATA:"LAST_YOUR_SAWAL_DATA"
}

export const MODAL_ACTIONS = {
    OPEN:"OPEN",
    CLOSE:"CLOSE",
}

export const LAST_DATA_ACTIONS = {
    LAST_DATA_SET:"LAST_DATA_SET",
    LAST_DATA_RESET:"LAST_DATA_RESET",
}

export const AUTH_MODAL = {
    OPEN:'AUTH_OPEN',
    CLOSE:'AUTH_CLOSE'
}

export enum SOCKET_IO_EVENT {
    MESSAGE = 'message',
    CONNECT = 'connect',
    DISCONNECT = 'disconnect',
    TYPING = 'typing',
    ONLINE = 'online',
    LEAVE_ROOM = 'leave_room',
    JOIN_ROORM = 'join_room',
    CUSTOMER_ONLINE = 'customer_online',
    ASTROLOGER_ONLINE = 'astrologer_online',
    ERROR = 'error',
}


export const DATA_TYPES = {
    ASTROLOGERS:"ASTROLOGERS",
    ASTROLOGER:"ASTROLOGER",
    PROFILE:"PROFILE",
}