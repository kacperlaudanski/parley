import { Badge, Button, Group, Stack, Text, Title, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { type Health,healthSchema } from '@parley/shared'
import { useEffect, useState } from 'react'

import classes from './app.module.css';

function App(): React.JSX.Element {
  const [health, setHealth] = useState<Health | null>(null);
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light');

  useEffect(
    () => {
      void fetch('/api/health')
        .then((res) => res.json())
        .then((data: unknown) => {
          setHealth(healthSchema.parse(data));
        });
    },
    []
  );

  return (
    <main className={classes.page}>
      <Stack gap='lg'>
        <Group justify='space-between'>
          <Title order={1}>Parley</Title>
          <Badge variant="light" color={health ? 'atrament' : 'gray'}>
            {health ? 'API OK' : 'Łączę z API…'}
          </Badge>
        </Group>
        <div className={classes.card}>
          <Stack gap="sm">
            <Title order={3}>Jak działa RAG?</Title>
            <Text>
              Najpierw szukamy fragmentów notatek pasujących do pytania, a potem model odpowiada na ich podstawie{' '}
              <span className={classes.citation}>[1]</span>
            </Text>
          </Stack>
        </div>
        <Group>
          <Button>Zapytaj</Button>
          <Button variant="light">Dodaj notatki</Button>
          <Button
            variant="subtle"
            color="gray"
            onClick={() => {
              setColorScheme(computedColorScheme === 'dark' ? 'light' : 'dark');
            }}
          >
            {computedColorScheme === 'dark' ? 'Jasny motyw' : 'Ciemny motyw'}
          </Button>
        </Group>
      </Stack>
    </main>
  );
}

export default App
