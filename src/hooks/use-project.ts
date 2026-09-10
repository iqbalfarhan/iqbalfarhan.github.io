import type { Project } from '@/types/project';
import { useQuery } from '@tanstack/react-query';

const projects: Project[] = [
	{
		title: 'Website Profile AxiomDev',
		type: 'web',
		slug: 'website-profile-axiomdev',
		desctiption: [
			'Kami mengerjakan website official ini secara team, website ini dapat di akses di https://axiomdev.id',
			'Website ini berisi daftar anggota, project yang dikerjakan, article dan testimony customer',
		],
		link: 'https://axiomdev.id',
		thumbnail: '/projects/axiomdev.png',
		client: 'Axiomdev.id',
	},
	{
		title: '.IQMN :: Iqbal Materi Ngajar',
		type: 'web',
		slug: 'iqmn-iqbal-materi-ngajar',
		desctiption: [
			'Platform untuk belajar dan mengajar. Berfungsi untuk menyimpan link google slide materi belajar',
			'Aplikasi web ini saya gunakan sewaktu menjadi pengajar partime di LP3I Balikpapan',
		],
		link: 'https://iqmn.my.id',
		thumbnail: '/projects/iqmn.png',
		client: 'iqbal farhan syuhada',
	},
	{
		title: 'Arunikasih invitation',
		type: 'web',
		slug: 'arunikasih-online-wedding-invitation',
		desctiption: [
			'arunikasih.com adalah platform untuk membuat undangan pernikahan online, sharing link undangan, Monitoring tamu yang hardir',
			'Aplikasi berbasis web ini bersifat selfservice, dimana user dapat membuat undangan pernikahan online sendiri dengan mudah',
		],
		link: 'https://arunikasih.com',
		thumbnail: '/projects/arunikasih-inv.png',
		client: 'iqbal farhan syuhada',
	},
	{
		title: 'SIAKAD PKBM Al-Madinah',
		type: 'web',
		slug: 'siakad-pkbm-al-madinah',
		desctiption: [
			'SIAKAD PKBM Al-Madinah adalah sistem informasi untuk mengelola data siswa, guru, dan kegiatan akademik di PKBM Al-Madinah',
			'Aplikasi berbasis web ini digunakan oleh sekolah untuk mempermudah proses administrasi akademik',
		],
		link: '',
		thumbnail: '/projects/siakad.png',
		client: 'PKBM Al-Madinah',
	},
	{
		title: 'Social Care Community',
		type: 'web',
		slug: 'social-care-community',
		desctiption: [
			'Official website social care community, sebuah komunitas sosial yang bergerak di bidang sosial dan kemanusiaan',
			'Website ini berisi informasi tentang kegiatan sosial, artikel, dan donasi untuk kegiatan sosial',
		],
		link: 'https://socialcarecommunity.my.id',
		thumbnail: '/projects/social-care.png',
		client: 'Social Care Community',
	},
];

async function fetchProjects(): Promise<Project[]> {
	return projects;
}

export const useProject = {
	lists: () => {
		return useQuery({
			queryKey: ['projects'],
			queryFn: fetchProjects,
		});
	},
};
