import { Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';
import HomePage from './Pages/HomePage';
import MainLayout from './Pages/MainLayout';
import JobsPage from './Pages/JobsPage';
import NotFound from './Pages/NotFound';
import JobPage from './Pages/JobPage';
const router =createBrowserRouter(
  createRoutesFromElements(
  <Route path='/' element={<MainLayout/>}>
    <Route index element={<HomePage/>}/>
    <Route path='/jobs' element={<JobsPage/> }/>
    <Route path='/jobs/:id' element={<JobPage/> }/>
    <Route path ='*' element={<NotFound/>}/>
  </Route>
    )

)

const App = () => {
  return <RouterProvider router={router}  />;
}


export default App;