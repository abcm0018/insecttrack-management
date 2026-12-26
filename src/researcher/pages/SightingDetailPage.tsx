import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  LinearProgress,
  Typography,
} from '@mui/material';

import ArrowBackOutlinedIcon
  from '@mui/icons-material/ArrowBackOutlined';

import {
  Link as RouterLink,
  useParams,
} from 'react-router-dom';

import useSightings from '../../hooks/useSightings';

import SightingReviewActions
  from '../components/SightingReviewActions';

import { PORTAL_PATHS }
  from '../../routes/paths';

import {
  SIGHTING_TYPE_LABELS,
  SIGHTING_STATUS_CONFIG,
} from '../utils/sightingLabels';

const dateFormatter = new Intl.DateTimeFormat(
  'es-ES',
  {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Europe/Madrid',
  },
);

function formatDate(value: string | null): string {
  return value
    ? dateFormatter.format(new Date(value))
    : 'No disponible';
}

interface DetailFieldProps {
  label: string;
  value: string;
}

function DetailField({
  label,
  value,
}: DetailFieldProps) {
  return (
    <Box>
      <Typography
        variant="body2"
        color="text.secondary"
      >
        {label}
      </Typography>

      <Typography sx={{ mt: 0.5 }}>
        {value}
      </Typography>
    </Box>
  );
}

export default function SightingDetailPage() {
  const { sightingId } = useParams();

    const sightings = useSightings();

    const sighting = sightings.find(
    (item) => item.id === sightingId,
    );

  if (!sighting) {
    return (
      <Box>
        <Typography variant="h1">
          Avistamiento no encontrado
        </Typography>

        <Button
          component={RouterLink}
          to={PORTAL_PATHS.researcher.sightings}
          sx={{ mt: 3 }}
        >
          Volver a avistamientos
        </Button>
      </Box>
    );
  }

  const status =
    SIGHTING_STATUS_CONFIG[sighting.reviewStatus];

  return (
    <Box>
      {/* Navegación superior */}
      <Button
        component={RouterLink}
        to={PORTAL_PATHS.researcher.sightings}
        startIcon={<ArrowBackOutlinedIcon />}
        sx={{ mb: 3, px: 0 }}
      >
        Volver a avistamientos
      </Button>

      {/* Encabezado */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h1">
            Avistamiento {sighting.id}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Datos simulados
          </Typography>
        </Box>

        <Chip
          label={status.label}
          color={status.color}
          variant="outlined"
        />
      </Box>

      {/* Contenido */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(2, minmax(0, 1fr))',
          },
          gap: 3,
          alignItems: 'start',
        }}
      >
        {/* Fotografía */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h2">
            Fotografía del avistamiento
          </Typography>

          <Box
            sx={{
              mt: 3,
              aspectRatio: '4 / 3',
              bgcolor: 'action.hover',
              borderRadius: 2,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {sighting.photoUrl ? (
              <Box
                component="img"
                src={sighting.photoUrl}
                alt={`Fotografía de ${sighting.id}`}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            ) : (
              <Typography color="text.secondary">
                Fotografía no disponible
              </Typography>
            )}
          </Box>
        </Card>

        {/* Información general */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h2">
            Información general
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
              },
              gap: 3,
              mt: 3,
            }}
          >
            <DetailField
              label="Tipo de avistamiento"
              value={SIGHTING_TYPE_LABELS[sighting.type]}
            />

            <DetailField
              label="Referencia"
              value={sighting.id}
            />

            <DetailField
              label="Fecha de captura"
              value={formatDate(sighting.capturedAt)}
            />

            <DetailField
              label="Fecha de recepción"
              value={formatDate(sighting.receivedAt)}
            />

            <DetailField
              label="Ubicación"
              value={sighting.location}
            />

            <DetailField
              label="Precisión GPS"
              value={
                sighting.coordinates?.accuracy != null
                  ? `${sighting.coordinates.accuracy} m`
                  : 'No disponible'
              }
            />

            <DetailField
              label="Latitud"
              value={
                sighting.coordinates?.latitude.toFixed(5)
                  ?? 'No disponible'
              }
            />

            <DetailField
              label="Longitud"
              value={
                sighting.coordinates?.longitude.toFixed(5)
                  ?? 'No disponible'
              }
            />
          </Box>

          <Divider sx={{ my: 3 }} />

          <DetailField
            label="Observaciones del ciudadano"
            value={
              sighting.observations
              ?? 'Sin observaciones'
            }
          />
        </Card>

        {/* Identificación automática */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h2">
            Identificación automática
          </Typography>

          {sighting.prediction ? (
            <Box sx={{ mt: 3 }}>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Especie propuesta por la IA
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  mt: 1,
                  fontStyle: 'italic',
                }}
              >
                {sighting.prediction.species}
              </Typography>

              {sighting.prediction.confidence != null && (
                <Box sx={{ mt: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Confianza del modelo
                    </Typography>

                    <Typography variant="body2">
                      {Math.round(
                        sighting.prediction.confidence * 100,
                      )} %
                    </Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={
                      sighting.prediction.confidence * 100
                    }
                    sx={{
                      height: 8,
                      borderRadius: 4,
                    }}
                  />
                </Box>
              )}
            </Box>
          ) : (
            <Typography
              color="text.secondary"
              sx={{ mt: 3 }}
            >
              No hay una predicción disponible.
            </Typography>
          )}
        </Card>

        {/* Revisión científica */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h2">
            Revisión científica
          </Typography>

          <Box
            sx={{
              mt: 3,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <DetailField
              label="Identificación confirmada"
              value={
                sighting.scientificIdentification
                ?? 'Pendiente de revisión'
              }
            />

            <DetailField
              label="Observaciones científicas"
              value={
                sighting.scientificNotes
                ?? 'Sin observaciones'
              }
            />

            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Etiquetas
              </Typography>

              {sighting.tags.length > 0 ? (
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1,
                    mt: 1,
                  }}
                >
                  {sighting.tags.map((tag) => (
                    <Chip key={tag} label={tag} />
                  ))}
                </Box>
              ) : (
                <Typography sx={{ mt: 0.5 }}>
                  Sin etiquetas
                </Typography>
              )}
            </Box>
          </Box>
        </Card>
      </Box>
      <SightingReviewActions
        key={sighting.id}
        sighting={sighting}
        />
    </Box>
  );
}