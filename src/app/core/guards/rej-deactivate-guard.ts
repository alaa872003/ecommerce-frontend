import { CanDeactivateFn } from '@angular/router';
export interface ICanComponentDeactivate{
  canDeactivate:()=> boolean | Promise<boolean>;
}
export const rejDeactivateGuard: CanDeactivateFn<ICanComponentDeactivate> = (component, currentRoute, currentState, nextState) => {
  console.log('CanDeactivate Guard Fired');


  return component.canDeactivate ? component.canDeactivate() : true;
};
