import {productForms} from './productForms';

export const services = [
  ['Custom formulation','/services/custom-formulation/'],
  ['Private labelling','/services/private-labeling/'],
  ['Third-party manufacturing','/services/third-party-mfg/'],
  ['Bulk manufacturing','/services/bulk-manufacturing/'],
  ['Packaging design','/services/packaging-design/'],
  ['Lab testing','/services/lab-testing/'],
];
export const categories = [
  ['Sports nutrition','/products/sports/'],['Paediatric nutrition','/products/pediatric/'],
  ['Bones & joints','/products/orthopedics/'],['Immunity','/products/immunity/'],
  ['Heart health','/products/cardio/'],['Hair & skin','/products/hair-skin/'],
  ['Liver health','/products/hepatic/'],['Eye care','/products/eye/']
];
export const formats = productForms.map(({id,name})=>[name,'/range-of-products/'+id+'/']);
export const company = [['About us','/about/'],['Leadership','/leaders/'],['Our process','/process/'],['Quality documents','/certifications/'],['Exports','/export/']];
export const navigation = [
  ['Services',[['All services','/services/'],...services,['Export support','/export/']]],
  ['Products',[['Product catalogue','/products/'],...categories]],
  ['Formats',[['Compare formats','/range-of-products/'],...formats]],
  ['Company',company.filter(([,href])=>href!=='/leaders/')],['Journal','/blog/'],['Contact','/contact/']
];
