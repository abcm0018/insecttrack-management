import { Box, Typography } from '@mui/material';

interface SectionPlaceholderProps {
  title: string;
}

export default function SectionPlaceholder({
  title,
}: SectionPlaceholderProps) {
  return (
    <Box>
      <Typography variant="h1" gutterBottom>
        {title}
      </Typography>

      <Typography color="text.secondary">
        Esta sección está en desarrollo.
      </Typography>
    </Box>
  );
}