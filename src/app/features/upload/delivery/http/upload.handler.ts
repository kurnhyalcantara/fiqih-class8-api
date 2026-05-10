import { Router } from 'express';
import { UploadedFile } from 'express-fileupload';
import { Container } from '../../../../../container';
import { createAuthMiddleware } from '../../../../middlewares/authenticate';
import { wrap } from '../../../../common/helpers';

export function createUploadHandler(c: Container): Router {
  const router = Router();
  const auth = createAuthMiddleware(c.authService);

  router.post('/upload', auth, wrap(async (req, res) => {
    const file = req.files?.file as UploadedFile | undefined;
    if (!file) {
      res.status(400).json({ msg: 'Tidak ada file yang dipilih' });
      return;
    }
    const result = await c.uploadFile.execute({
      size: file.size,
      mimetype: file.mimetype,
      tempFilePath: file.tempFilePath,
    });
    res.json({ url: result.url });
  }));

  router.post('/destroy', auth, wrap(async (req, res) => {
    await c.deleteFile.execute(req.body.public_id);
    res.json({ msg: 'Image Deleted.' });
  }));

  return router;
}
