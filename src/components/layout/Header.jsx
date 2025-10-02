import { MapPin, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../../contexts/ThemeContext'

const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const { isDark, toggleTheme } = useTheme()
	const location = useLocation()

	const navigation = [
		{ name: 'Home', href: '/' },
		{ name: 'Regions', href: '/regions' },
		{ name: 'Categories', href: '/categories' },
		{ name: 'Practical Info', href: '/practical-info' },
		{ name: 'For Business', href: '/business' },
	]

	const isActive = path => location.pathname === path

	return (
		<header className='sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex justify-between items-center h-16'>
					{/* Logo */}
					<Link to='/' className='flex items-center space-x-2'>
						<MapPin className='h-8 w-8 text-primary-500' />
						<div className='flex flex-col'>
							<span className='text-xl font-bold text-gray-900 dark:text-white'>
								UzbekTravel
							</span>
							<span className='text-xs text-gray-500 dark:text-gray-400 -mt-1'>
								Budget Explorer
							</span>
						</div>
					</Link>

					{/* Desktop Navigation */}
					<nav className='hidden md:flex items-center space-x-8'>
						{navigation.map(item => (
							<Link
								key={item.name}
								to={item.href}
								className={`text-sm font-medium transition-colors duration-200 ${
									isActive(item.href)
										? 'text-primary-600 dark:text-primary-400'
										: 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400'
								}`}
							>
								{item.name}
							</Link>
						))}
					</nav>

					{/* Right side buttons */}
					<div className='flex items-center space-x-4'>
						{/* Search button */}
						<button className='p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors'>
							<Search className='h-5 w-5' />
						</button>

						{/* Theme toggle */}
						<button
							onClick={toggleTheme}
							className='p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors'
						>
							{isDark ? (
								<Sun className='h-5 w-5' />
							) : (
								<Moon className='h-5 w-5' />
							)}
						</button>

						{/* Mobile menu button */}
						<button
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className='md:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
						>
							{isMenuOpen ? (
								<X className='h-6 w-6' />
							) : (
								<Menu className='h-6 w-6' />
							)}
						</button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<div className='md:hidden'>
						<div className='px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700'>
							{navigation.map(item => (
								<Link
									key={item.name}
									to={item.href}
									className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
										isActive(item.href)
											? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
											: 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
									}`}
									onClick={() => setIsMenuOpen(false)}
								>
									{item.name}
								</Link>
							))}
						</div>
					</div>
				)}
			</div>
		</header>
	)
}

export default Header
