import React, { useMemo } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const RichTextEditor = ({ 
  value, 
  onChange, 
  placeholder = 'Nhập nội dung bài viết...', 
  error,
  helperText,
  minHeight = 300 
}) => {
  // Toolbar configuration
  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'script': 'sub' }, { 'script': 'super' }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'direction': 'rtl' }],
      [{ 'align': [] }],
      ['blockquote', 'code-block'],
      ['link', 'image', 'video'],
      ['clean']
    ],
    clipboard: {
      matchVisual: false,
    }
  }), []);

  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet', 'indent',
    'direction', 'align',
    'blockquote', 'code-block',
    'link', 'image', 'video'
  ];

  const handleChange = (content, delta, source, editor) => {
    onChange(content);
  };

  return (
    <Box>
      <Paper
        variant="outlined"
        sx={{
          borderColor: error ? 'error.main' : 'divider',
          borderRadius: 1,
          overflow: 'hidden',
          '& .ql-toolbar': {
            borderColor: error ? 'error.main' : 'divider',
            backgroundColor: 'grey.50',
          },
          '& .ql-container': {
            borderColor: error ? 'error.main' : 'divider',
            minHeight: `${minHeight}px`,
            fontSize: '16px',
            lineHeight: 1.6,
          },
          '& .ql-editor': {
            fontFamily: 'inherit',
            '& p': {
              marginBottom: '12px',
            },
            '& h1, & h2, & h3, & h4, & h5, & h6': {
              fontWeight: 600,
              marginBottom: '8px',
              marginTop: '16px',
              '&:first-child': {
                marginTop: 0,
              },
            },
            '& ul, & ol': {
              paddingLeft: '24px',
              marginBottom: '12px',
            },
            '& li': {
              marginBottom: '4px',
            },
            '& blockquote': {
              borderLeft: '4px solid #1976d2',
              paddingLeft: '16px',
              marginLeft: 0,
              fontStyle: 'italic',
              color: 'text.secondary',
            },
            '& code': {
              backgroundColor: '#f5f5f5',
              padding: '2px 4px',
              borderRadius: '4px',
              fontFamily: 'Monaco, Consolas, monospace',
            },
            '& pre': {
              backgroundColor: '#f5f5f5',
              padding: '12px',
              borderRadius: '4px',
              overflow: 'auto',
            },
            '& img': {
              maxWidth: '100%',
              height: 'auto',
            },
          },
          '& .ql-snow .ql-tooltip': {
            zIndex: 1500,
          },
        }}
      >
        <ReactQuill
          theme="snow"
          value={value || ''}
          onChange={handleChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
        />
      </Paper>
      
      {(error || helperText) && (
        <Typography
          variant="caption"
          color={error ? 'error.main' : 'text.secondary'}
          sx={{ mt: 1, display: 'block' }}
        >
          {error || helperText}
        </Typography>
      )}
    </Box>
  );
};

export default RichTextEditor;