import { useMemo } from "react";
import { useAppState } from "../state/AppState";
import { t as translate, type I18nKey, type Lang } from "./strings";

export function useI18n() {
  const { state, actions } = useAppState();

  return useMemo(
    () => ({
      lang: state.lang,
      setLang: (lang: Lang) => actions.setLang(lang),
      t: (key: I18nKey) => translate(state.lang, key),
    }),
    [state.lang, actions],
  );
}
