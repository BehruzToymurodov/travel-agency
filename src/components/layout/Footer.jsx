import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
	const currentYear = new Date().getFullYear()

	const footerLinks = {
		explore: [
			{ name: 'All Regions', href: '/regions' },
			{ name: 'Budget Calculator', href: '/calculator' },
			{ name: 'Travel Tips', href: '/practical-info' },
			{ name: 'Photo Gallery', href: '/gallery' },
		],
		services: [
			{ name: 'Hotels & Hostels', href: '/categories/stay' },
			{ name: 'Restaurants', href: '/categories/eat' },
			{ name: 'Transportation', href: '/categories/travel' },
			{ name: 'Experiences', href: '/categories/experiences' },
		],
		business: [
			{ name: 'List Your Business', href: '/business/register' },
			{ name: 'Premium Promotion', href: '/business/premium' },
			{ name: 'Business Dashboard', href: '/business/dashboard' },
			{ name: 'Contact Us', href: '/contact' },
		],
		regions: [
			{ name: 'Tashkent', href: '/regions/tashkent' },
			{ name: 'Samarkand', href: '/regions/samarkand' },
			{ name: 'Bukhara', href: '/regions/bukhara' },
			{ name: 'Khiva', href: '/regions/khiva' },
		],
	}

	return (
		<footer className='bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8'>
					{/* Brand Section */}
					<div className='lg:col-span-1'>
						<Link to='/' className='flex items-center space-x-2 mb-4'>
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
						<p className='text-sm text-gray-600 dark:text-gray-400 mb-4'>
							Discover Uzbekistan affordably with trusted local services across
							all 13 regions.
						</p>
						<div className='flex space-x-4'>
							<a
								href='#'
								className='text-gray-400 hover:text-primary-500 transition-colors'
							>
								<Facebook className='h-5 w-5' />
							</a>
							<a
								href='#'
								className='text-gray-400 hover:text-primary-500 transition-colors'
							>
								<Instagram className='h-5 w-5' />
							</a>
							<a
								href='#'
								className='text-gray-400 hover:text-primary-500 transition-colors'
							>
								<Twitter className='h-5 w-5' />
							</a>
						</div>
					</div>

					{/* Links Sections */}
					<div>
						<h3 className='text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4'>
							Explore
						</h3>
						<ul className='space-y-2'>
							{footerLinks.explore.map(link => (
								<li key={link.name}>
									<Link
										to={link.href}
										className='text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors'
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className='text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4'>
							Services
						</h3>
						<ul className='space-y-2'>
							{footerLinks.services.map(link => (
								<li key={link.name}>
									<Link
										to={link.href}
										className='text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors'
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className='text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4'>
							Business
						</h3>
						<ul className='space-y-2'>
							{footerLinks.business.map(link => (
								<li key={link.name}>
									<Link
										to={link.href}
										className='text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors'
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className='text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4'>
							Top Regions
						</h3>
						<ul className='space-y-2'>
							{footerLinks.regions.map(link => (
								<li key={link.name}>
									<Link
										to={link.href}
										className='text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors'
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Contact Info */}
				<div className='mt-8 pt-8 border-t border-gray-200 dark:border-gray-700'>
					<div className='flex flex-col md:flex-row justify-between items-center'>
						<div className='flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 mb-4 md:mb-0'>
							<div className='flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400'>
								<Mail className='h-4 w-4' />
								<span>info@uzbektravel.com</span>
							</div>
							<div className='flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400'>
								<Phone className='h-4 w-4' />
								<span>+998 71 123 4567</span>
							</div>
						</div>
						<p className='text-sm text-gray-500 dark:text-gray-400'>
							© {currentYear} UzbekTravel. All rights reserved.
						</p>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
