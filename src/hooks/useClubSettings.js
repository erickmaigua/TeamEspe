import { useState, useEffect } from 'react';
import { getPublicSettings } from '../firebase/services';
import { COMPARSAS_EVENT, isValidHttpsUrl, normalizeComparsasDate } from '../config/clubData';

/**
 * Resolve public club & Comparsas settings from Firestore with static defaults.
 * @returns {{ comparsasFormUrl: string, comparsasDate: string, comparsasLocation: string, comparsasActive: boolean, loading: boolean }}
 */
export function useClubSettings() {
  const [settings, setSettings] = useState({
    comparsasFormUrl: isValidHttpsUrl(COMPARSAS_EVENT.registrationFormUrl)
      ? COMPARSAS_EVENT.registrationFormUrl
      : '',
    comparsasDate: COMPARSAS_EVENT.dateLabel,
    comparsasLocation: COMPARSAS_EVENT.campus,
    comparsasActive: true,
    loading: true,
  });

  useEffect(() => {
    let active = true;

    getPublicSettings()
      .then((data) => {
        if (!active || !data) return;
        const remoteUrl =
          typeof data.comparsasFormUrl === 'string' && isValidHttpsUrl(data.comparsasFormUrl)
            ? data.comparsasFormUrl.trim()
            : '';

        setSettings({
          comparsasFormUrl: remoteUrl || (isValidHttpsUrl(COMPARSAS_EVENT.registrationFormUrl) ? COMPARSAS_EVENT.registrationFormUrl : ''),
          comparsasDate: normalizeComparsasDate(data.comparsasDate),
          comparsasLocation: data.comparsasLocation || COMPARSAS_EVENT.campus,
          comparsasActive: data.comparsasActive !== undefined ? Boolean(data.comparsasActive) : true,
          loading: false,
        });
      })
      .catch(() => {
        if (active) {
          setSettings((prev) => ({ ...prev, loading: false }));
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return settings;
}
