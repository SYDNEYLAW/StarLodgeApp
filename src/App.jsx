import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Welcome from './pages/Welcome';
import GuestInfo from './pages/GuestInfo';
import Services from './pages/Services';
import LocalGuide from './pages/LocalGuide';
import FAQs from './pages/FAQs';

function App() {
  const router = createBrowserRouter(
    [
      {
        element: <Layout />,
        children: [
          { index: true, element: <Welcome /> },
          { path: 'info', element: <GuestInfo /> },
          { path: 'services', element: <Services /> },
          { path: 'guide', element: <LocalGuide /> },
          { path: 'faq', element: <FAQs /> },
        ],
      },
    ],
    {
      future: {
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      },
    }
  );

  return <RouterProvider router={router} />;
}

export default App;
