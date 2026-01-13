/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import RegisterController from '#controllers/auth/register_controller' //faire lazy loading
import router from '@adonisjs/core/services/router'

router.get('/', async (ctx) => {
  await ctx.auth.check()

  return ctx.view.render('pages/home')
})

router
  .group(() => {
    router.get('/register', [RegisterController, 'show']).as('register.show')

    router.post('/register', [RegisterController, 'store']).as('register.store')
  })
  .as('auth')
  .prefix('/auth')
