(function() {
  'use strict';

  angular.module('MenuApp')
  .controller('SignUpController', SignUpController);

  SignUpController.$inject = ['MenuDataService', 'UserService'];
  function SignUpController(MenuDataService, UserService) {
    var signUp = this;

    signUp.user = {};
    signUp.completed = false;
    signUp.invalidMenuItem = false;

    signUp.submit = function () {
      // Check if menu item exists
      MenuDataService.getItemsForCategory(signUp.user.menuItem)
        .then(function (items) {
          // If we get items, it means the menu item exists
          signUp.invalidMenuItem = false;
          UserService.saveUser(signUp.user);
          signUp.completed = true;
        })
        .catch(function () {
          signUp.invalidMenuItem = true;
        });
    };
  }

})();
