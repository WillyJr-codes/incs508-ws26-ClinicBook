// English UI text. Each area keeps its text in one file under ./en/.
import { common } from './en/common';
import { patient } from './en/patient';
import { staff } from './en/staff';
import { demo } from './en/demo';

export const en = { common, patient, staff, demo };
export type Text = typeof en;
