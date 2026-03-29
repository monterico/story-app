import HomePage from '../pages/home/home-page';
import AddPage from '../pages/home/add-page';
import BookmarkPage from '../pages/home/bookmark-page';
import AboutPage from '../pages/about/about-page';
import RegisterPage from '../pages/register/register-page';

const routes = {
  '/': new HomePage(),
  '/about': new AboutPage(),
  '/register': new RegisterPage(),
  '/add': new AddPage(),
  '/bookmark': new BookmarkPage(),
};

export default routes;
