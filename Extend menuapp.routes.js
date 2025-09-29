.state('signup', {
  url: '/signup',
  templateUrl: 'templates/signup.template.html',
  controller: 'SignUpController as signUp'
})
.state('myinfo', {
  url: '/myinfo',
  templateUrl: 'templates/myinfo.template.html',
  controller: 'MyInfoController as myInfo'
});
