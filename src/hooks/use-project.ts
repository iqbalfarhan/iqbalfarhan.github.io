import type { Project } from '@/types/project';
import { useQuery } from '@tanstack/react-query';

const projects: Project[] = [
	{
		id: 1,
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
		id: 2,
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
		id: 3,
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
		id: 4,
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
		id: 5,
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
	{
		id: 6,
		title: 'Company Profile PT. KSB',
		type: 'web',
		slug: 'kalimantan-sinergi-bersama',
		desctiption: [
			'Website Company profile PT. Kalimantan sinergi bersama, sebuah perusahaan yang bergerak di bidang kontraktor',
			'Website ini berisi informasi tentang profile, termasuk layanan, project yang dikerjakan, dan informasi kontak perusahaan',
			'Website ini dibuat menggunakan CMS php Wordpress',
		],
		link: 'https://kalimantansinergibersama',
		thumbnail: '/projects/ptksb.png',
		client: 'PT. Kalimantan Sinergi Bersama',
	},
	{
		id: 7,
		title: 'Siakad YaaBunayya Balikpapan',
		type: 'web',
		slug: 'ppdb-yaabunayya-balikpapan',
		desctiption: [
			'Sistem informasi Akademik Berkembang SDIT Yaa-Bunayya Balikpapan. Saat ini memiliki fitur Web profile dan PPDB',
			'Halaman Web Profile sekolah ini menampilkan profile sekolah, fasilitas, informasi yayasan dan informasi Penerimaan peserta didik baru (PPDB).',
		],
		link: 'https://yaabunayya-balikpapan.sch.id/',
		thumbnail: '/projects/yaabunayya.png',
		client: 'Yayasan Bina Ummat Cemerlang',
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
