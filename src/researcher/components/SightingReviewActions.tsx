import { useState } from 'react';

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from '@mui/material';

import type {
  SightingDetail,
  SightingReviewAction,
} from '../../types/sighting';

import { reviewSighting }
  from '../../services/sightings.service';

type ReviewMode =
  | 'validate'
  | 'correct'
  | 'discard';

interface SightingReviewActionsProps {
  sighting: SightingDetail;
}

const dialogTitles: Record<ReviewMode, string> = {
  validate: 'Validar avistamiento',
  correct: 'Corregir identificación',
  discard: 'Marcar para descarte',
};

export default function SightingReviewActions({
  sighting,
}: SightingReviewActionsProps) {
  const [mode, setMode] =
    useState<ReviewMode | null>(null);

  const [species, setSpecies] = useState('');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const canReview = Boolean(
    sighting.prediction?.species.trim() &&
    sighting.photoUrl,
  );

  const isDiscarded =
    sighting.reviewStatus === 'marked_for_discard';

  const isValidated =
    sighting.reviewStatus === 'validated';

  const handleOpen = (nextMode: ReviewMode) => {
    setSpecies(
      sighting.scientificIdentification ??
      sighting.prediction?.species ??
      '',
    );

    setNotes(sighting.scientificNotes ?? '');
    setTags(sighting.tags.join(', '));
    setReason('');
    setError('');
    setMode(nextMode);
  };

  const handleClose = () => {
    setMode(null);
    setError('');
  };

  const handleConfirm = () => {
    if (!mode) return;

    const parsedTags = tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    let action: SightingReviewAction;

    switch (mode) {
      case 'validate':
        action = {
          type: 'validate',
          notes,
          tags: parsedTags,
        };
        break;

      case 'correct':
        action = {
          type: 'correct',
          species,
          notes,
          tags: parsedTags,
        };
        break;

      case 'discard':
        action = {
          type: 'discard',
          reason,
        };
        break;
    }

    try {
      reviewSighting(sighting.id, action);
      handleClose();
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'No se pudo completar la operación.',
      );
    }
  };

  const invalidForm =
    (mode === 'correct' && !species.trim()) ||
    (mode === 'discard' && !reason.trim());

  if (isDiscarded) {
    return (
      <Alert severity="warning" sx={{ mt: 3 }}>
        Este avistamiento está marcado para descarte.

        {sighting.discardReason && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            Motivo: {sighting.discardReason}
          </Typography>
        )}
      </Alert>
    );
  }

  return (
    <Box sx={{ mt: 3 }}>
      {!canReview && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Se necesita una fotografía y una predicción
          de la IA para validar o corregir la
          identificación.
        </Alert>
      )}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Button
          color="error"
          variant="outlined"
          onClick={() => handleOpen('discard')}
        >
          Marcar para descarte
        </Button>

        <Button
          variant="outlined"
          disabled={!canReview}
          onClick={() => handleOpen('correct')}
        >
          Corregir identificación
        </Button>

        <Button
          variant="contained"
          disabled={!canReview || isValidated}
          onClick={() => handleOpen('validate')}
        >
          Validar avistamiento
        </Button>
      </Box>

      <Dialog
        open={mode !== null}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {mode ? dialogTitles[mode] : ''}
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              pt: 1,
            }}
          >
            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            {mode === 'discard' ? (
              <>
                <Typography color="text.secondary">
                  El registro se retirará del listado
                  ordinario y quedará disponible para
                  su revisión administrativa. No se
                  eliminará definitivamente.
                </Typography>

                <TextField
                  label="Motivo del descarte"
                  value={reason}
                  onChange={(event) =>
                    setReason(event.target.value)
                  }
                  multiline
                  minRows={3}
                  required
                  fullWidth
                />
              </>
            ) : (
              <>
                <Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    Identificación original de la IA
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,
                      fontStyle: 'italic',
                    }}
                  >
                    {sighting.prediction?.species
                      ?? 'No disponible'}
                  </Typography>
                </Box>

                {mode === 'correct' && (
                  <TextField
                    label="Identificación científica"
                    value={species}
                    onChange={(event) =>
                      setSpecies(event.target.value)
                    }
                    required
                    fullWidth
                  />
                )}

                <TextField
                  label="Etiquetas"
                  value={tags}
                  onChange={(event) =>
                    setTags(event.target.value)
                  }
                  helperText="Separa las etiquetas mediante comas."
                  fullWidth
                />

                <TextField
                  label="Observaciones científicas"
                  value={notes}
                  onChange={(event) =>
                    setNotes(event.target.value)
                  }
                  multiline
                  minRows={3}
                  fullWidth
                />
              </>
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={handleClose}>
            Cancelar
          </Button>

          <Button
            variant="contained"
            color={mode === 'discard' ? 'error' : 'primary'}
            disabled={invalidForm || !mode}
            onClick={handleConfirm}
          >
            {mode === 'discard'
              ? 'Confirmar descarte'
              : mode === 'correct'
                ? 'Confirmar corrección'
                : 'Confirmar validación'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}