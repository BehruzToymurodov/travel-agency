import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { ThemeProvider } from './contexts/ThemeContext'
import Business from './pages/Business'
import CategoriesList from './pages/categories/CategoriesList'
import Home from './pages/Home'
import PracticalInfo from './pages/PracticalInfo'
import RegionDetail from './pages/regions/RegionDetail'
import RegionsList from './pages/regions/RegionsList'

function App() {
	return (
		<ThemeProvider>
			<Router>
				<Layout>
					<Routes>
						<Route path='/' element={<Home />} />
						<Route path='/regions' element={<RegionsList />} />
						<Route path='/regions/:regionId' element={<RegionDetail />} />
						<Route path='/categories' element={<CategoriesList />} />
						<Route
							path='/categories/:categoryId'
							element={<CategoriesList />}
						/>
						<Route path='/practical-info' element={<PracticalInfo />} />
						<Route path='/business' element={<Business />} />
						<Route path='/business/register' element={<Business />} />
						<Route path='/business/premium' element={<Business />} />
						<Route path='/business/dashboard' element={<Business />} />
						<Route path='/contact' element={<PracticalInfo />} />
						<Route path='/calculator' element={<PracticalInfo />} />
						<Route path='/gallery' element={<Home />} />
					</Routes>
				</Layout>
			</Router>
		</ThemeProvider>
	)
}

export default App
