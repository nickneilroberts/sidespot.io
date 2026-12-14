import { Routes } from '@angular/router';
import { Vision } from './vision/vision';
import { Team } from './team/team';
import { Code } from './code/code';
import { Report } from './report/report';
import { OtherMaterials } from './other-materials/other-materials';

export const routes: Routes = [
  { path: '', component: Vision, title: 'Vision' },
  { path: 'team', component: Team, title: 'Team' },
  { path: 'code', component: Code, title: 'Code' },
  { path: 'report', component: Report, title: 'Report' },
  { path: 'other-materials', component: OtherMaterials, title: 'Other Materials' },
];