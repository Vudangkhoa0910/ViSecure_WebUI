import React, { useRef, useMemo } from 'react';
import { Box, Paper, Toolbar, Button, Divider, Typography, ButtonGroup } from '@mui/material';

const RichTextEditor = ({ value, onChange, placeholder = 'Nhập nội dung...', minHeight = 400 }) => {
  const editorRef = useRef(null);

  // Format functions
  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      editorRef.current.focus();
      handleChange();
    }
  };

  const handleChange = () => {
    if (editorRef.current && onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, text);
    handleChange();
  };

  const handleKeyDown = (e) => {
    // Handle keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          formatText('bold');
          break;
        case 'i':
          e.preventDefault();
          formatText('italic');
          break;
        case 'u':
          e.preventDefault();
          formatText('underline');
          break;
        case 'z':
          if (e.shiftKey) {
            e.preventDefault();
            formatText('redo');
          } else {
            e.preventDefault();
            formatText('undo');
          }
          break;
        default:
          break;
      }
    }
    
    // Handle Enter key for proper line breaks
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.execCommand('insertHTML', false, '<br><br>');
      handleChange();
    }
  };

  const insertLink = () => {
    const url = prompt('Nhập URL:');
    if (url) {
      formatText('createLink', url);
    }
  };

  const toolbarButtons = [
    { label: 'Đậm', command: 'bold', shortcut: 'Ctrl+B' },
    { label: 'Nghiêng', command: 'italic', shortcut: 'Ctrl+I' },
    { label: 'Gạch chân', command: 'underline', shortcut: 'Ctrl+U' },
    { divider: true },
    { label: 'Tiêu đề', command: 'formatBlock', value: 'h3' },
    { label: 'Trích dẫn', command: 'formatBlock', value: 'blockquote' },
    { divider: true },
    { label: 'Danh sách', command: 'insertUnorderedList' },
    { label: 'Danh sách số', command: 'insertOrderedList' },
    { divider: true },
    { label: 'Liên kết', onClick: insertLink },
    { label: 'Code', command: 'formatBlock', value: 'pre' },
    { divider: true },
    { label: 'Hoàn tác', command: 'undo' },
    { label: 'Làm lại', command: 'redo' },
  ];

  return (
    <Paper 
      variant="outlined" 
      sx={{ 
        overflow: 'hidden',
        borderRadius: 3,
        border: '2px solid',
        borderColor: 'divider',
        '&:focus-within': {
          borderColor: 'primary.main',
        }
      }}
    >
      {/* Toolbar */}
      <Box 
        sx={{ 
          bgcolor: 'background.default', 
          borderBottom: '1px solid',
          borderColor: 'divider',
          p: 2,
        }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {toolbarButtons.map((button, index) => {
            if (button.divider) {
              return (
                <Divider 
                  key={index} 
                  orientation="vertical" 
                  flexItem 
                  sx={{ mx: 1, height: 32, alignSelf: 'center' }} 
                />
              );
            }
            
            return (
              <Button
                key={index}
                size="small"
                variant="outlined"
                onClick={button.onClick || (() => formatText(button.command, button.value))}
                sx={{
                  minWidth: 'auto',
                  px: 2,
                  py: 0.5,
                  borderRadius: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                  fontSize: '0.75rem',
                  color: 'text.secondary',
                  borderColor: 'divider',
                  '&:hover': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    borderColor: 'primary.main',
                  },
                }}
              >
                {button.label}
              </Button>
            );
          })}
        </Box>
      </Box>

      <Divider />

      {/* Editor */}
      <Box
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleChange}
        onPaste={handlePaste}
        onKeyDown={handleKeyDown}
        dangerouslySetInnerHTML={{ __html: value || '' }}
        sx={{
          minHeight,
          p: 2,
          outline: 'none',
          cursor: 'text',
          lineHeight: 1.6,
          '&:focus': {
            bgcolor: 'background.paper',
          },
          '& h1, & h2, & h3, & h4, & h5, & h6': {
            fontWeight: 600,
            marginTop: 2,
            marginBottom: 1,
          },
          '& h3': {
            fontSize: '1.25rem',
            color: 'primary.main',
          },
          '& p': {
            marginBottom: 1,
          },
          '& ul, & ol': {
            paddingLeft: 3,
            marginBottom: 1,
          },
          '& li': {
            marginBottom: 0.5,
          },
          '& blockquote': {
            borderLeft: 4,
            borderColor: 'primary.main',
            paddingLeft: 2,
            marginLeft: 0,
            marginY: 2,
            fontStyle: 'italic',
            bgcolor: 'grey.50',
            padding: 2,
          },
          '& pre': {
            bgcolor: 'grey.900',
            color: 'common.white',
            padding: 2,
            borderRadius: 1,
            overflow: 'auto',
            fontFamily: 'monospace',
          },
          '& a': {
            color: 'primary.main',
            textDecoration: 'underline',
          },
          '& img': {
            maxWidth: '100%',
            height: 'auto',
          },
        }}
      />

      {!value && (
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{
            position: 'absolute',
            top: 60,
            left: 16,
            pointerEvents: 'none',
            fontStyle: 'italic',
          }}
        >
          {placeholder}
        </Typography>
      )}
    </Paper>
  );
};

export default RichTextEditor;