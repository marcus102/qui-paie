import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type {
  AppState,
  Feature,
  Lang,
  Participant,
  DiscoveredPeer,
  Role,
  LastResult,
} from "./types";

const STORAGE_KEYS = {
  lang: "qpl_lang",
  myName: "qpl_my_name",
} as const;

type Action =
  | { type: "SET_LANG"; lang: Lang }
  | { type: "SET_MY_NAME"; myName: string }
  | { type: "SET_ROLE"; role: Role | null }
  | { type: "SET_FEATURE"; feature: Feature }
  | { type: "SET_FAIR_MODE"; fair: boolean }
  | { type: "SET_DISCOVERED"; peers: DiscoveredPeer[] }
  | { type: "ADD_DISCOVERED"; peer: DiscoveredPeer }
  | { type: "REMOVE_DISCOVERED"; peerId: string }
  | { type: "ADD_PARTICIPANT"; participant: Participant }
  | { type: "REMOVE_PARTICIPANT"; id: string }
  | { type: "CLEAR_PARTICIPANTS" }
  | { type: "SET_LAST_WINNER"; feature: Feature; winnerId: string }
  | { type: "SET_LAST_RESULT"; result: LastResult | null }
  | { type: "RESET_SESSION" }
  | { type: "SET_SESSION_ID"; sessionId: string | null };

const initialState: AppState = {
  lang: "fr",
  myName: "",

  role: null,
  feature: "payer",
  fairMode: true,

  sessionId: null,

  discoveredPeers: [],
  participants: [],

  lastWinnerByFeature: {},
  lastResult: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_LANG":
      return { ...state, lang: action.lang };

    case "SET_MY_NAME":
      return { ...state, myName: action.myName };

    case "SET_ROLE":
      return { ...state, role: action.role };

    case "SET_FEATURE":
      return { ...state, feature: action.feature };

    case "SET_FAIR_MODE":
      return { ...state, fairMode: action.fair };

    case "SET_DISCOVERED":
      return { ...state, discoveredPeers: action.peers };

    case "ADD_DISCOVERED": {
      const exists = state.discoveredPeers.some(
        (p) => p.peerId === action.peer.peerId,
      );
      if (exists) return state;
      return {
        ...state,
        discoveredPeers: [action.peer, ...state.discoveredPeers],
      };
    }

    case "REMOVE_DISCOVERED":
      return {
        ...state,
        discoveredPeers: state.discoveredPeers.filter(
          (p) => p.peerId !== action.peerId,
        ),
      };

    case "ADD_PARTICIPANT": {
      const nameNorm = action.participant.name.trim().toLowerCase();
      const already =
        state.participants.some(
          (p) => p.name.trim().toLowerCase() === nameNorm,
        ) ||
        (action.participant.peerId
          ? state.participants.some(
              (p) => p.peerId === action.participant.peerId,
            )
          : false);

      if (already) return state;
      return {
        ...state,
        participants: [...state.participants, action.participant],
      };
    }

    case "REMOVE_PARTICIPANT":
      return {
        ...state,
        participants: state.participants.filter((p) => p.id !== action.id),
      };

    case "CLEAR_PARTICIPANTS":
      return { ...state, participants: [] };

    case "SET_LAST_WINNER":
      return {
        ...state,
        lastWinnerByFeature: {
          ...state.lastWinnerByFeature,
          [action.feature]: action.winnerId,
        },
      };

    case "SET_LAST_RESULT":
      return { ...state, lastResult: action.result };

    case "RESET_SESSION":
      return {
        ...state,
        role: null,
        sessionId: null,
        discoveredPeers: [],
        participants: [],
        lastResult: null,
      };

    case "SET_SESSION_ID":
      return { ...state, sessionId: action.sessionId };

    default:
      return state;
  }
}

type AppStateContextValue = {
  state: AppState;
  actions: {
    setLang: (lang: Lang) => void;
    setMyName: (myName: string) => void;
    setRole: (role: Role | null) => void;
    setFeature: (feature: Feature) => void;
    setFairMode: (fair: boolean) => void;

    addDiscovered: (peer: DiscoveredPeer) => void;
    removeDiscovered: (peerId: string) => void;
    clearDiscovered: () => void;

    addParticipant: (participant: Participant) => void;
    removeParticipant: (id: string) => void;
    clearParticipants: () => void;

    setLastWinner: (feature: Feature, winnerId: string) => void;
    setLastResult: (result: LastResult | null) => void;
    setSessionId: (sessionId: string | null) => void;

    resetSession: () => void;
  };
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load persisted prefs
  useEffect(() => {
    (async () => {
      const [lang, myName] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.lang),
        AsyncStorage.getItem(STORAGE_KEYS.myName),
      ]);

      if (lang === "fr" || lang === "en") dispatch({ type: "SET_LANG", lang });
      if (typeof myName === "string" && myName.trim().length > 0) {
        dispatch({ type: "SET_MY_NAME", myName: myName.trim() });
      }
    })().catch(() => {
      // Ignore storage read errors (non-blocking).
    });
  }, []);

  // Persist prefs
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.lang, state.lang).catch(() => {});
  }, [state.lang]);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.myName, state.myName).catch(() => {});
  }, [state.myName]);

  const value: AppStateContextValue = useMemo(
    () => ({
      state,
      actions: {
        setLang: (lang) => dispatch({ type: "SET_LANG", lang }),
        setMyName: (myName) => dispatch({ type: "SET_MY_NAME", myName }),
        setRole: (role) => dispatch({ type: "SET_ROLE", role }),
        setFeature: (feature) => dispatch({ type: "SET_FEATURE", feature }),
        setFairMode: (fair) => dispatch({ type: "SET_FAIR_MODE", fair }),

        addDiscovered: (peer) => dispatch({ type: "ADD_DISCOVERED", peer }),
        removeDiscovered: (peerId) =>
          dispatch({ type: "REMOVE_DISCOVERED", peerId }),
        clearDiscovered: () => dispatch({ type: "SET_DISCOVERED", peers: [] }),

        addParticipant: (participant) =>
          dispatch({ type: "ADD_PARTICIPANT", participant }),
        removeParticipant: (id) => dispatch({ type: "REMOVE_PARTICIPANT", id }),
        clearParticipants: () => dispatch({ type: "CLEAR_PARTICIPANTS" }),

        setLastWinner: (feature, winnerId) =>
          dispatch({ type: "SET_LAST_WINNER", feature, winnerId }),
        setLastResult: (result) =>
          dispatch({ type: "SET_LAST_RESULT", result }),

        setSessionId: (sessionId) =>
          dispatch({ type: "SET_SESSION_ID", sessionId }),

        resetSession: () => dispatch({ type: "RESET_SESSION" }),
      },
    }),
    [state],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
