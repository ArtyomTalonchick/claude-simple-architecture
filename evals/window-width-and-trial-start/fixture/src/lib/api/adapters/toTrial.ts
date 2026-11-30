type RawTrial = { ends_at: string };

export const toTrial = (raw: RawTrial) => ({ endsOn: raw.ends_at.slice(0, 10) });
