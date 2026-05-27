import MenuIcon from '@mui/icons-material/Menu';
import MovieFilterIcon from '@mui/icons-material/MovieFilter';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import type { ReactElement } from 'react';
import { useState } from 'react';

type GalleryItem = {
  title: string;
  image: string;
  area: string;
};

type MainArticle = {
  title: string;
  image: string;
  description: string;
  details: string;
};

type SidebarItem = {
  title: string;
  image: string;
  description: string;
};

const asset = (fileName: string): string => `${process.env.PUBLIC_URL}/assets/${fileName}`;

const menuItems = ['Главная', 'Популярное', 'Новинки', 'О сайте'];

const galleryItems: GalleryItem[] = [
  {
    title: 'Breaking Bad',
    image: 'breaking-bad.jpg',
    area: 'main',
  },
  {
    title: 'The Crown',
    image: 'the-crown.jpg',
    area: 'top',
  },
  {
    title: 'Dark',
    image: 'dark.jpg',
    area: 'middle',
  },
  {
    title: 'Stranger Things',
    image: 'stranger-things.jpg',
    area: 'wide',
  },
];

const mainArticles: MainArticle[] = [
  {
    title: 'Очень странные дела',
    image: 'stranger-things.jpg',
    description:
      'Мистические события в небольшом городке, исчезновение мальчика и странные явления, которые никто не может объяснить.',
    details:
      'Расследование приводит к секретам лаборатории, параллельному миру и опасности, которая затрагивает всех вокруг.',
  },
  {
    title: 'Корона',
    image: 'the-crown.jpg',
    description:
      'Историческая драма о жизни и правлении королевы Елизаветы II: политика, семья, ответственность и выбор.',
    details:
      'Сериал показывает, как личные решения становятся частью большой истории и влияют на общество, семью и государство.',
  },
];

const sidebarItems: SidebarItem[] = [
  {
    title: 'Шерлок',
    image: 'sherlock.jpg',
    description: 'Детективные расследования в современном Лондоне, логика, наблюдательность и острые диалоги.',
  },
  {
    title: 'Тьма',
    image: 'dark.jpg',
    description: 'Запутанная история о времени, исчезновениях и тайнах нескольких поколений жителей Виндена.',
  },
  {
    title: 'Breaking Bad',
    image: 'breaking-bad.jpg',
    description: 'Учитель химии делает опасный выбор, который постепенно превращает его жизнь в цепочку решений.',
  },
  {
    title: 'Игра престолов',
    image: 'game-of-thrones.jpg',
    description: 'Эпическая борьба домов, драконы, интриги и битва за власть в мире Вестероса.',
  },
];

function Navigation(): ReactElement {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const navigationButtons = (
    <Stack
      component="nav"
      direction={isMobile ? 'column' : 'row'}
      spacing={isMobile ? 1 : 2}
      sx={{ alignItems: isMobile ? 'stretch' : 'center' }}
    >
      {menuItems.map((item, index) => (
        <Button
          key={item}
          color={index === 0 ? 'secondary' : 'inherit'}
          variant={index === 0 ? 'contained' : 'text'}
          href="#"
          onClick={() => setOpen(false)}
        >
          {item}
        </Button>
      ))}
    </Stack>
  );

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider', backdropFilter: 'blur(10px)' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'center', minHeight: 72 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
          </Stack>

          {isMobile ? (
            <>
              <IconButton aria-label="Открыть меню" onClick={() => setOpen(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
                <Box sx={{ width: 250, p: 2 }}>{navigationButtons}</Box>
              </Drawer>
            </>
          ) : (
            navigationButtons
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

function HeroGallery(): ReactElement {
  return (
    <Box
      component="section"
      aria-label="Галерея сериалов"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
        gridTemplateRows: { xs: 'repeat(4, 220px)', md: '170px 170px 120px' },
        gridTemplateAreas: {
          xs: '"main" "top" "middle" "wide"',
          md: '"main top" "main middle" "wide wide"',
        },
        gap: 2,
        mb: 5,
      }}
    >
      {galleryItems.map((item) => (
        <Card
          key={item.title}
          sx={{
            gridArea: item.area,
            position: 'relative',
            overflow: 'hidden',
            minHeight: 120,
            '&:hover img': {
              transform: 'scale(1.06)',
            },
          }}
        >
          <CardMedia
            component="img"
            image={asset(item.image)}
            alt={item.title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s ease' }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(15,23,42,0.05), rgba(15,23,42,0.68))',
            }}
          />
          <Typography
            variant="h5"
            color="common.white"
            sx={{ position: 'absolute', left: 20, bottom: 18, fontWeight: 800 }}
          >
            {item.title}
          </Typography>
        </Card>
      ))}
    </Box>
  );
}

function ArticleCard({ article, reversed = false }: { article: MainArticle; reversed?: boolean }): ReactElement {
  const image = (
    <CardMedia
      component="img"
      image={asset(article.image)}
      alt={article.title}
      sx={{
        width: '100%',
        height: { xs: 190, md: 160 },
        objectFit: 'cover',
        borderRadius: 0,
      }}
    />
  );

  const content = (
    <Stack spacing={1.5} alignItems="flex-start">
      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.5 }}>
        {article.description}
      </Typography>

      <Button variant="contained" href="#">
        Подробнее
      </Button>
    </Stack>
  );

  return (
    <Card
      component="article"
      sx={{
        mb: 3,
        border: 1,
        borderColor: 'divider',
        borderRadius: 0,
        boxShadow: 'none',
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 2 } }}>
        <Typography variant="h5" align="center" gutterBottom>
          {article.title}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '220px 1fr' },
            gap: 2,
            alignItems: 'start',
          }}
        >
          {reversed ? (
            <>
              {image}
              {content}
            </>
          ) : (
            <>
              {content}
              {image}
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}


function SidebarCard({ item, imageFirst }: { item: SidebarItem; imageFirst: boolean }): ReactElement {
  const text = (
    <Box>
      <Typography variant="subtitle1" fontWeight={800} gutterBottom>
        {item.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.55, mb: 1.5 }}>
        {item.description}
      </Typography>
      <Button variant="outlined" size="small" href="#">
        Подробнее
      </Button>
    </Box>
  );

  const image = <Avatar src={asset(item.image)} alt={item.title} sx={{ width: 88, height: 88, border: 1, borderColor: 'divider' }} />;

  return (
    <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ py: 1.5 }}>
      {imageFirst ? image : text}
      {imageFirst ? text : image}
    </Stack>
  );
}

function MainContent(): ReactElement {
  return (
    <Box
      component="main"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
        gap: { xs: 3, lg: 4 },
      }}
    >
      <Box component="section" aria-label="Основной контент">
        {mainArticles.map((article, index) => (
          <ArticleCard key={article.title} article={article} reversed={index % 2 === 1} />
        ))}
      </Box>

      <Box component="aside" aria-label="Дополнительные материалы">
        <Card sx={{ p: 2.5, height: '100%' }}>
          <Typography variant="h5" gutterBottom>
            Рекомендации
          </Typography>
          <Divider sx={{ mb: 1 }} />
          {sidebarItems.map((item, index) => (
            <Box key={item.title}>
              <SidebarCard item={item} imageFirst={index % 2 === 1} />
              {index < sidebarItems.length - 1 && <Divider />}
            </Box>
          ))}
        </Card>
      </Box>
    </Box>
  );
}

function Footer(): ReactElement {
  return (
    <Box component="footer" sx={{ mt: 6, py: 3, borderTop: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
        >
          <Typography variant="body2" color="text.secondary">
            © 2026 · Сайт сделал Боровой Димитрий
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

export default function App(): ReactElement {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navigation />

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
        </Box>

        <HeroGallery />
        <MainContent />
      </Container>

      <Footer />
    </Box>
  );
}
