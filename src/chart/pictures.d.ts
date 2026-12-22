export type Picture = { ad: string; zemin: string; ara: RegExp | null; parca: (string | number)[][]; simge?: string };
declare const pictures: Record<string, Picture>;
export default pictures;
